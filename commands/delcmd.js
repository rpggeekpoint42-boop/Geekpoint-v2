const { customCmds, saveCustomCmds } = require('../lib/database')
const { isOwner, isAdmin } = require('../lib/functions')

module.exports = {
    name: 'delcmd',
    async execute({ sock, msg, jid, from, body, isGroup }) {
        if (!isOwner(from) && !(isGroup && await isAdmin(sock, jid, from))) {
            return sock.sendMessage(jid, { text: '❌ Só dono ou admin.' }, { quoted: msg })
        }

        const match = body.match(/!delcmd\s+\((.+?)\)/i)
        if (!match) {
            return sock.sendMessage(jid, { text: '❌ Use: !delcmd (gatilho)' }, { quoted: msg })
        }

        const gatilho = match[1].trim().toLowerCase()
        if (customCmds[gatilho]) {
            delete customCmds[gatilho]
            saveCustomCmds()
            await sock.sendMessage(jid, { text: `✅ Comando *${gatilho}* apagado.` }, { quoted: msg })
        } else {
            await sock.sendMessage(jid, { text: '❌ Esse comando não existe.' }, { quoted: msg })
        }
    }
}
