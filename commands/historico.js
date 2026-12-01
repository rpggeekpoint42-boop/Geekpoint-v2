const { historico } = require('../lib/database')

module.exports = {
    name: 'historico',
    async execute({ sock, msg, jid }) {
        const qtd = historico.get(jid)?.length || 0
        await sock.sendMessage(jid, {
            text: `📚 *Histórico da conversa*\n\nO bot guardou *${qtd}* mensagens recentes nesta conversa.`
        }, { quoted: msg })
    }
}
