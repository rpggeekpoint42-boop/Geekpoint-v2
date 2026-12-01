const config = require('../config')

function isOwner(jid) {
    const num = jid.replace(/\D/g, '')
    return config.owner.some(o => num.endsWith(o) || o.endsWith(num))
}

async function isAdmin(sock, jid, participant) {
    try {
        const meta = await sock.groupMetadata(jid)
        const p = meta.participants.find(x => x.id === participant)
        return p && (p.admin === 'admin' || p.admin === 'superadmin')
    } catch {
        return false
    }
}

function processResponse(text) {
    // Respostas alternativas com |
    if (text.includes('|')) {
        const options = text.split('|').map(t => t.trim()).filter(Boolean)
        text = options[Math.floor(Math.random() * options.length)]
    }

    // Número aleatório <random> 1%100
    text = text.replace(/<random>\s*(\d+)%(\d+)/gi, (_, min, max) => {
        min = parseInt(min)
        max = parseInt(max)
        return Math.floor(Math.random() * (max - min + 1)) + min
    })

    return text
}

async function sendMulti(sock, jid, text, quoted = null) {
    const parts = text.split('\\\\').map(t => t.trim()).filter(Boolean)
    for (const part of parts) {
        await sock.sendMessage(jid, { text: part }, { quoted })
        if (parts.length > 1) await new Promise(r => setTimeout(r, 600))
    }
}

module.exports = { isOwner, isAdmin, processResponse, sendMulti }
