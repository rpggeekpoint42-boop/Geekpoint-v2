const os = require('os')

module.exports = {
    name: 'ping',
    async execute({ sock, msg, jid }) {
        const start = Date.now()
        const grupos = Object.keys(await sock.groupFetchAllParticipating()).length
        const latencia = Date.now() - start
        const plataforma = os.platform() === 'android' ? 'Termux (Android)' : `${os.platform()} ${os.arch()}`

        await sock.sendMessage(jid, {
            text: `🏓 *Pong!*\n\n⚡ Velocidade: *${latencia}ms*\n👥 Grupos: *${grupos}*\n📱 Rodando em: *${plataforma}*`
        }, { quoted: msg })
    }
}
