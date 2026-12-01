const { welcomes, saveWelcomes } = require('../lib/database')
const { isOwner, isAdmin } = require('../lib/functions')

module.exports = {
    name: 'legendabv',
    async execute({ sock, msg, jid, from, args, isGroup }) {
        if (!isGroup) return sock.sendMessage(jid, { text: '❌ Só funciona em grupo.' }, { quoted: msg })
        if (!(await isAdmin(sock, jid, from)) && !isOwner(from)) {
            return sock.sendMessage(jid, { text: '❌ Só administradores podem usar.' }, { quoted: msg })
        }

        const sub = args[0]?.toLowerCase()

        if (sub === 'on') {
            if (!welcomes[jid]) welcomes[jid] = { enabled: true, text: 'Bem-vindo(a) #numerodele# ao grupo *#nomedogp#*!' }
            else welcomes[jid].enabled = true
            saveWelcomes()
            await sock.sendMessage(jid, { text: '✅ Mensagem de boas-vindas *ativada*.' }, { quoted: msg })
        }
        else if (sub === 'off') {
            if (welcomes[jid]) welcomes[jid].enabled = false
            saveWelcomes()
            await sock.sendMessage(jid, { text: '✅ Mensagem de boas-vindas *desativada*.' }, { quoted: msg })
        }
        else {
            const texto = args.join(' ')
            if (!texto) {
                return sock.sendMessage(jid, {
                    text: '❌ Use:\n!legendabv on\n!legendabv off\n!legendabv <texto>\n\nPlaceholders:\n#numerodele# #nomedogp# #desc# #membros#'
                }, { quoted: msg })
            }
            welcomes[jid] = { enabled: true, text: texto }
            saveWelcomes()
            await sock.sendMessage(jid, { text: '✅ Mensagem de boas-vindas definida e ativada!' }, { quoted: msg })
        }
    }
}
