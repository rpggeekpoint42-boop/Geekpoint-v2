# 🎮 GeekPoint Bot V2

Bot de WhatsApp feito especialmente para o RPG **GeekPoint**.

Compatível com **Termux** (Android).

---

## ✨ Comandos inclusos

| Comando | Descrição |
|---------|-----------|
| `!ping` | Mostra velocidade, quantos grupos e onde está rodando |
| `!historico` | Quantas mensagens recentes o bot guardou na conversa |
| `!legendabv on` | Ativa mensagem de boas-vindas (só admin) |
| `!legendabv off` | Desativa mensagem de boas-vindas |
| `!legendabv <texto>` | Define a mensagem de boas-vindas |
| `!ban @usuário` | Remove a pessoa do grupo (só admin) |
| `!marcar [texto]` | Marca todos os membros |
| `!hidetag [texto]` | Marca todos de forma oculta |
| `!addcmd (gatilho) resposta` | Cria comando personalizado |
| `!delcmd (gatilho)` | Apaga comando personalizado |
| `$Quest` | Recebe uma quest aleatória do GeekPoint |

### Placeholders da boas-vindas:
- `#numerodele#` → número da pessoa
- `#nomedogp#` → nome do grupo
- `#desc#` → descrição do grupo
- `#membros#` → quantidade de membros

### Recursos dos comandos personalizados:
- `|` → escolhe resposta aleatória
- `\\` → envia várias mensagens em sequência
- `<random> 1%100` → gera número aleatório

---

## 📥 Instalação no Termux

```bash
pkg update -y && pkg upgrade -y
pkg install nodejs git -y
termux-setup-storage

# Entre na pasta do bot
cd geekpoint_bot_V2

# Instale as dependências
npm install

# Coloque seu número no config.js
nano config.js

# Inicie o bot
node index.js
```

---

## 🔗 Conexão

Na primeira vez o bot pergunta:

1. **QR Code** → Escaneia com a câmera
2. **Código de Pareamento** → Digita o número e recebe um código de 8 dígitos (recomendado no Termux)

---

## 📁 Estrutura

```
geekpoint_bot_V2/
├── index.js              ← Conexão + reconhecimento de comandos
├── config.js             ← Configurações (dono, prefixo...)
├── package.json
├── lib/
│   ├── database.js       ← Banco de dados (JSON)
│   └── functions.js      ← Funções úteis
├── commands/
│   ├── ping.js
│   ├── historico.js
│   ├── legendabv.js
│   ├── ban.js
│   ├── marcar.js
│   ├── hidetag.js
│   ├── addcmd.js
│   ├── delcmd.js
│   └── index.js
└── database/             ← Arquivos salvos automaticamente
```

---

Feito com ❤️ para o GeekPoint RPG
