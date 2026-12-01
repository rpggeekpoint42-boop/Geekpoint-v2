const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys')
const { Boom } = require('@hapi/boom')
const pino = require('pino')
const qrcode = require('qrcode-terminal')
const readline = require('readline')
const os = require('os')

const config = require('./config')
const commands = require('./commands')
const { customCmds, historico, welcomes } = require('./lib/database')
const { processResponse, sendMulti } = require('./lib/functions')

// ====================== INTERFACE DE PERGUNTA ======================
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function pergunta(texto) {
    return new Promise(resolve => rl.question(texto, resolve))
}

// ====================== INICIAR BOT ======================
async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys')
    const { version } = await fetchLatestBaileysVersion()

    // Pergunta o método de conexão (só se ainda não estiver logado)
    let usePairingCode = false
    let phoneNumber = null

    if (!state.creds.registered && config.escolherMetodoConexao) {
        console.log('\n========================================')
        console.log(`     ${config.botName}`)
        console.log('========================================\n')
        console.log('Escolha o método de conexão:\n')
        console.log('1 - QR Code (escaneia com a câmera)')
        console.log('2 - Código de Pareamento (recomendado no Termux)\n')

        const escolha = await pergunta('Digite 1 ou 2: ')

        if (escolha.trim() === '2') {
            usePairingCode = true
            phoneNumber = await pergunta('\nDigite seu número com DDI (ex: 5511999999999): ')
            phoneNumber = phoneNumber.replace(/\D/g, '')
        }
        console.log('')
    }

    const sock = makeWASocket({
        version,
        auth: state,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false,
        browser: [config.botName, 'Chrome', '1.0.0'],
        generateHighQualityLinkPreview: true
    })

    // Se escolheu código de pareamento
    if (usePairingCode && phoneNumber) {
        setTimeout(async () => {
            try {
                const code = await sock.requestPairingCode(phoneNumber)
                console.log('\n========================================')
                console.log('📱 CÓDIGO DE PAREAMENTO:')
                console.log(`\n     ${code}\n`)
                console.log('========================================')
                console.log('Vá em WhatsApp → Aparelhos conectados →')
                console.log('Conectar um aparelho → Conectar com número de telefone')
                console.log('e digite o código acima.\n')
            } catch (err) {
                console.error('Erro ao gerar código de pareamento:', err)
            }
        }, 3000)
    }

    sock.ev.on('creds.update', saveCreds)

    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect, qr } = update

        // Mostra QR Code se escolheu esse método
        if (qr && !usePairingCode) {
            console.log('\n📱 Escaneie o QR Code abaixo com o WhatsApp:\n')
            qrcode.generate(qr, { small: true })
            console.log('\n(WhatsApp → Aparelhos conectados → Conectar um aparelho)\n')
        }

        if (connection === 'open') {
            console.log(`\n✅ ${config.botName} conectado com sucesso!`)
            console.log(`📱 Rodando em: ${os.platform()} ${os.arch()}`)
            console.log(`👑 Dono configurado: ${config.owner.join(', ') || 'Nenhum'}`)
            console.log('========================================\n')
            rl.close()
        }

        if (connection === 'close') {
            const statusCode = (lastDisconnect?.error instanceof Boom)
                ? lastDisconnect.error.output.statusCode
                : 0

            const shouldReconnect = statusCode !== DisconnectReason.loggedOut

            console.log('Conexão fechada. Motivo:', statusCode)
            console.log('Reconectando...', shouldReconnect)

            if (shouldReconnect) {
                startBot()
            } else {
                console.log('Bot deslogado. Delete a pasta auth_info_baileys e inicie novamente.')
                process.exit(0)
            }
        }
    })

    // ====================== RECONHECIMENTO DE COMANDOS ======================
    sock.ev.on('messages.upsert', async ({ messages, type }) => {
        if (type !== 'notify') return

        for (const msg of messages) {
            if (!msg.message || msg.key.fromMe) continue

            const jid = msg.key.remoteJid
            const from = msg.key.participant || msg.key.remoteJid
            const isGroup = jid.endsWith('@g.us')
            const body = (
                msg.message.conversation ||
                msg.message.extendedTextMessage?.text ||
                ''
            ).trim()

            // Guarda no histórico
            if (!historico.has(jid)) historico.set(jid, [])
            const hist = historico.get(jid)
            hist.push({ from, body, time: Date.now() })
            if (hist.length > config.maxHistorico) hist.shift()

            if (!body) continue

            // ========== COMANDOS PERSONALIZADOS (sem prefixo) ==========
            const trigger = body.trim().toLowerCase()
            if (customCmds[trigger]) {
                const resposta = processResponse(customCmds[trigger])
                await sendMulti(sock, jid, resposta, msg)
                continue
            }

            // ========== COMANDOS COM PREFIXO ==========
            if (!body.startsWith(config.prefix)) continue

            const args = body.slice(config.prefix.length).trim().split(/ +/)
            const commandName = args.shift()?.toLowerCase()

            const cmd = commands[commandName]
            if (cmd) {
                try {
                    await cmd.execute({
                        sock,
                        msg,
                        jid,
                        from,
                        args,
                        body,
                        isGroup
                    })
                } catch (e) {
                    console.error(`Erro no comando ${commandName}:`, e)
                }
            }
        }
    })

    // ====================== BOAS-VINDAS ======================
    sock.ev.on('group-participants.update', async (update) => {
        const { id, participants, action } = update
        if (action !== 'add') return
        if (!welcomes[id] || !welcomes[id].enabled) return

        try {
            const meta = await sock.groupMetadata(id)
            for (const user of participants) {
                let texto = welcomes[id].text
                    .replace(/#numerodele#/gi, `@${user.split('@')[0]}`)
                    .replace(/#nomedogp#/gi, meta.subject)
                    .replace(/#desc#/gi, meta.desc || 'Sem descrição')
                    .replace(/#membros#/gi, meta.participants.length.toString())

                await sock.sendMessage(id, {
                    text: texto,
                    mentions: [user]
                })
            }
        } catch (e) {
            console.log('Erro na boas-vindas:', e.message)
        }
    })
}

// Inicia
console.log(`\n🚀 Iniciando ${config.botName}...\n`)
startBot().catch(err => {
    console.error('Erro ao iniciar o bot:', err)
    process.exit(1)
})
