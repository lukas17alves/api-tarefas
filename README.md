# 🎨 FocusFlow

> Interface moderna de gerenciamento de tarefas. Frontend responsivo com HTML5, CSS3 e JavaScript Vanilla, integrado com API Node.js e MongoDB Atlas.

![Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ Funcionalidades

- 📝 Criar, editar e deletar tarefas
- ✅ Marcar tarefas como concluídas
- 🔍 Busca em tempo real
- 🎯 Filtros (Todas, Pendentes, Concluídas)
- 📊 Estatísticas e progresso visual
- 🔔 Notificações toast elegantes
- 📱 100% responsivo
- 💾 Persistência no MongoDB Atlas
- 🎨 Design moderno com animações suaves

## 🚀 Tecnologias

| Tecnologia | Uso |
|------------|-----|
| HTML5 | Estrutura semântica |
| CSS3 | Design moderno com gradientes e animações |
| JavaScript | Lógica pura (Vanilla JS) |
| Fetch API | Comunicação com backend |
| Google Fonts | Tipografia Inter |

## 🎨 Design

- **Paleta**: Gradiente roxo/azul (#667eea → #764ba2)
- **Tipografia**: Inter (Google Fonts)
- **Cards** com sombras e hover effects
- **Animações** suaves e profissionais
- **Layout** centralizado e responsivo

## 📁 Estrutura

```
├── index.html      # Estrutura HTML
├── script.js       # Lógica JavaScript
├── style.css       # Estilos e design
└── README.md
```

## 🛠️ Como Usar

### 1. Certifique-se que a API está rodando

```bash
cd focusflow-api
npm run dev
```

### 2. Abra o Frontend

**Opção 1:** Clique duplo no `index.html`

**Opção 2:** Pelo terminal:
```bash
start index.html
```

## 📸 Preview

```
┌────────────────────────────────────┐
│       ✨ FocusFlow    🟢 Conectado │
│   Organize suas tarefas com foco   │
├────────────────────────────────────┤
│  [📋4]  [⏳2]  [✅2]  [📊50%]    │
├────────────────────────────────────┤
│  ➕ Adicionar Nova Tarefa          │
│  [_________________________]       │
│  [    Adicionar Tarefa ➕    ]     │
├────────────────────────────────────┤
│  [Todas][Pendentes][Concluídas]    │
│              [🔍 Buscar...]        │
├────────────────────────────────────┤
│  ☐ Estudar Node.js        [✏️][🗑️]│
│  ✓ MongoDB conectado       [✏️][🗑️]│
└────────────────────────────────────┘
```

## 🔌 Integração com Backend

O frontend consome a API REST em `http://localhost:3000/tarefas`:

```javascript
const API_URL = 'http://localhost:3000/tarefas';
```

## 🌐 Deploy

Este frontend pode ser hospedado gratuitamente em:
- ▲ [Vercel](https://vercel.com)
- 🌐 [Netlify](https://netlify.com)
- 📄 [GitHub Pages](https://pages.github.com)

## 👨‍💻 Autor

**Lucas Alves**
- GitHub: [@lukas17alves](https://github.com/lukas17alves)
- Projeto: [FocusFlow](https://github.com/lukas17alves/api-tarefas)

## 📄 Licença

MIT License - veja [LICENSE](LICENSE) para detalhes.

---

⭐ Se este projeto te ajudou, considere dar uma estrela!
