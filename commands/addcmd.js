const { customCmds, saveCustomCmds } = require('../lib/database')
const { isOwner, isAdmin } = require('../lib/functions')

module.exports = {
    name: 'addcmd',
    async execute({ sock, msg, jid, from, body, isGroup }) {
        if (!isOwner(from) && !(isGroup && await isAdmin(sock, jid, from))) {
            return sock.sendMessage(jid, { text: '❌ Só dono ou admin.' }, { quoted: msg })
        }

        const match = body.match(/!addcmd\s+\((.+?)\)\s+([\s\S]+)/i)
        if (!match) {
            return sock.sendMessage(jid, {
                text: `❌ Formato correto:\n!addcmd (gatilho) resposta\n\nExemplos:\n!addcmd (oi) Olá!\n!addcmd (sorte) Você tirou <random> 1%100\n\nRecursos:\n• | → respostas alternativas\n• \\\\ → várias mensagens\n• <random> 1%100 → número aleatório`
            }, { quoted: msg })
        }

        const gatilho = match[1].trim().toLowerCase()
        const resposta = match[2].trim()

        customCmds[gatilho] = resposta
        saveCustomCmds()

        await sock.sendMessage(jid, {
            text: `✅ Comando criado!\nGatilho: *${gatilho}*\nAgora basta mandar "${gatilho}" (sem o !)`
        }, { quoted: msg })
    }
}
