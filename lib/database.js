const fs = require('fs')
const path = require('path')

const DB_DIR = path.join(__dirname, '..', 'database')
if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR)

const CUSTOM_CMDS_FILE = path.join(DB_DIR, 'customcmds.json')
const WELCOME_FILE = path.join(DB_DIR, 'welcomes.json')

function loadJSON(file, defaultValue = {}) {
    try {
        if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8'))
    } catch (e) {}
    return defaultValue
}

function saveJSON(file, data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2))
}

let customCmds = loadJSON(CUSTOM_CMDS_FILE, {})
let welcomes = loadJSON(WELCOME_FILE, {})
const historico = new Map()

// ====================== QUEST GEEKPOINT ======================
const QUEST = `*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*❓ Pergunta*

* *Qual é seu anime favorito?*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*❓ Pergunta*

* *Qual Sua/Seu protagonista favorito?*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*❓ Pergunta*

* *Qual A Diferença Entre Falha E Ilusão?*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*❓ Pergunta*

* *Qual a diferença Entre Golpes Avançado É Especial?*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*⚔️  Desafio*

* *De bom dia/ tarde/Noite No Grupo Da Sua Raça Ou Classe*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*⚔️  Desafio*

* *Curta Uma Publicação Do canal* *Geekpoint No whatsapp*
*https://whatsapp.com/channel/0029VbBYNHICsU9R9vcIL72S*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*🎁Recompensa*

* *VOCÊ GANHOU:100🪙*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*🎁Recompensa*

* *VOCÊ GANHOU:200🪙*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*🎁Recompensa*

* *VOCÊ GANHOU:300🪙*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*🎁Recompensa*

* *VOCÊ GANHOU:400🪙*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*🎁Recompensa*

* *VOCÊ GANHOU:500🪙*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*🎁Recompensa*

* *VOCÊ GANHOU:10💎*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*🎁Recompensa*

* *VOCÊ GANHOU:20💎*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*🎁Recompensa*

* *VOCÊ GANHOU:30💎*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*❓ Pergunta*

* *Qual a diferença entre ataques é golpes?*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*❓ Pergunta*

* *Entre paralisia com dano é paralisia Sem dano qual vence?*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*⚔️ Desafio*

* *Em Um Uma Batalha Sr habilidade Ganhar De Golpes?*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*❓ Pergunta*

* *Qual Sistema poderia ser adicionado na sua Opinião?*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*|*➖✦➖✦➖ ᯓ ᎒•' 👾'•᎒ ᯓ ➖✦➖✦➖*
📜 *QUEST GEEKPOINT*

*⚔️ Desafio*

* *Qual está sendo sua principal dificuldade No RPG?*

*➖✦➖✦➖ ᯓ ᎒•'🎯'•᎒ ᯓ ➖✦➖✦➖*`

if (!customCmds['$quest']) {
    customCmds['$quest'] = QUEST
    saveJSON(CUSTOM_CMDS_FILE, customCmds)
}

module.exports = {
    customCmds,
    welcomes,
    historico,
    saveCustomCmds: () => saveJSON(CUSTOM_CMDS_FILE, customCmds),
    saveWelcomes: () => saveJSON(WELCOME_FILE, welcomes)
}
