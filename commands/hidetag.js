module.exports = {
    name: 'hidetag',
    async execute({ sock, msg, jid, args, isGroup }) {
        if (!isGroup) return
        const meta = await sock.groupMetadata(jid)
        const members = meta.participants.map(p => p.id)
        const texto = args.join(' ') || 'Atenção pessoal!'

        await sock.sendMessage(jid, {
            text: texto,
            mentions: members
        }, { quoted: msg })
    }
}
