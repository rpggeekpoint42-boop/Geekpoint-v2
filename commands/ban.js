const { isOwner, isAdmin } = require('../lib/functions')

module.exports = {
    name: 'ban',
    async execute({ sock, msg, jid, from, isGroup }) {
        if (!isGroup) return
        if (!(await isAdmin(sock, jid, from)) && !isOwner(from)) {
            return sock.sendMessage(jid, { text: '❌ Só admins.' }, { quoted: msg })
        }

        const mentioned = msg.message.extendedTextMessage?.contextInfo?.mentionedJid || []
        if (!mentioned.length) {
            return sock.sendMessage(jid, { text: '❌ Marque alguém: !ban @pessoa' }, { quoted: msg })
        }

        for (const user of mentioned) {
            if (isOwner(user) || user === sock.user.id) {
                await sock.sendMessage(jid, { text: '🛡️ Não posso banir o dono ou o próprio bot.' }, { quoted: msg })
                continue
            }
            try {
                await sock.groupParticipantsUpdate(jid, [user], 'remove')
                await sock.sendMessage(jid, {
                    text: `✅ Removido: @${user.split('@')[0]}`,
                    mentions: [user]
                }, { quoted: msg })
            } catch {
                await sock.sendMessage(jid, { text: '❌ Erro ao banir (preciso ser admin).' }, { quoted: msg })
            }
        }
    }
}
