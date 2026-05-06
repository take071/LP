# IronWay Forge — Landing Page

Landing page completa de e-commerce fitness com carrinho funcional, busca, modal de produtos e muito mais.

## Estrutura de Arquivos

```
ironway-forge/
├── index.html              # Página principal
├── css/
│   ├── variables.css       # Design tokens (cores, espaçamentos, etc.)
│   ├── base.css            # Reset e estilos base
│   ├── components.css      # Componentes reutilizáveis (botões, cards, etc.)
│   ├── sections.css        # Estilos das seções (hero, nav, footer, etc.)
│   ├── responsive.css      # Media queries responsivas
│   └── improvements.css    # Novas funcionalidades (modal, busca, etc.)
├── js/
│   ├── products.js         # Dados dos produtos, categorias e planos
│   ├── cart.js             # Lógica do carrinho (localStorage)
│   ├── main.js             # App principal (renderização, interações)
│   └── improvements.js     # Melhorias: busca, modal, contador, sort
└── README.md
```

## Como Rodar Localmente

### Opção 1 — VS Code Live Server (Recomendado)

1. Instale a extensão **Live Server** no VS Code
2. Abra a pasta `ironway-forge/` no VS Code
3. Clique com o botão direito em `index.html` → **Open with Live Server**
4. A página abrirá em `http://127.0.0.1:5500`

### Opção 2 — Python (sem instalar nada)

```bash
# Entre na pasta do projeto
cd ironway-forge

# Python 3
python3 -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

Acesse: **http://localhost:8080**

### Opção 3 — Node.js (npx)

```bash
cd ironway-forge
npx serve .
```

Acesse: **http://localhost:3000**

### Opção 4 — PHP

```bash
cd ironway-forge
php -S localhost:8080
```

> ⚠️ **Importante:** Não abra o `index.html` diretamente com duplo clique (protocolo `file://`).
> As imagens do Unsplash e fontes do Google precisam de um servidor HTTP para funcionar corretamente.

---

## Funcionalidades

| Feature | Descrição |
|---|---|
| 🛒 Carrinho | Drawer lateral com persistência via localStorage |
| 🔍 Busca | Overlay com busca em tempo real (Ctrl+K) |
| 🖼️ Modal de Produto | Detalhes completos com specs e seletor de quantidade |
| 📊 Ordenação | Ordenar por preço, avaliação e número de reviews |
| 🚚 Barra de Frete | Progresso visual para frete grátis no carrinho |
| 🔢 Contadores | Animação de contagem nos stats do hero |
| ↑ Voltar ao Topo | Botão flutuante após scroll |
| 📱 Responsivo | Layout adaptado para mobile, tablet e desktop |
| ✨ Animações | Scroll-triggered animations em todas as seções |

## Tecnologias

- **HTML5** semântico com ARIA
- **CSS3** modular com custom properties
- **JavaScript** vanilla (sem frameworks)
- **Fontes:** Oswald + Inter (Google Fonts)
- **Imagens:** Unsplash (CDN)
- **Avatares:** DiceBear API
