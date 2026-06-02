# 🖥️ Fernando Alves — Portfolio Website

Site de portfólio pessoal desenvolvido com HTML, CSS puro e Tailwind CSS, apresentando habilidades, projetos e informações de contato.

---

## 📁 Estrutura do Projeto

```
portfolio/
├── index.html          # Estrutura principal da página
├── styles.css          # Estilos globais e responsividade customizada
├── script.js           # Interatividade (menu mobile, formulário, scroll)
└── Images/
    ├── images (1).png  # Ícone do header
    ├── Home_art 1.jpg  # Ilustração da seção hero
    ├── 1712800495403.jpg # Foto de perfil
    ├── Giticon.png     # Ícone do GitHub
    └── linkedin-removebg-preview.png # Ícone do LinkedIn
```

---

## 🚀 Como Executar

Nenhuma dependência ou build necessário — é um site estático puro.

1. **Clone ou baixe** os arquivos do projeto
2. **Abra** o `index.html` diretamente no navegador

> ⚠️ Para evitar problemas com caminhos de imagem, prefira abrir via servidor local:
> ```bash
> # Com Python
> python -m http.server 8000
>
> # Com Node.js (npx)
> npx serve .
> ```
> Depois acesse `http://localhost:8000` no navegador.

---

## 📌 Seções da Página

| Seção | ID | Descrição |
|---|---|---|
| Hero | `#secao-inicio` | Apresentação principal com nome, título e links sociais |
| Sobre Mim | `#secao-sobre` | Foto, bio e barra de hard skills |
| Portfólio | `#secao-portfolio` | Cards de projetos desenvolvidos |
| Contato | `#secao-contato` | Formulário de contato com validação |

---

## ⚙️ Funcionalidades

- **Menu mobile full-screen** com animação de entrada e fechamento por ESC, clique no botão ✕ ou em qualquer link
- **Scroll suave** para todas as âncoras internas (`href="#..."`)
- **Formulário de contato** com validação de campos e feedback visual de sucesso/erro
- **Layout responsivo** para desktop, tablet e mobile (até 480px)

---

## 🛠️ Decisões Técnicas

### HTML + Tailwind CSS (utilitários) + CSS puro
A estilização usa uma abordagem híbrida intencional: **Tailwind CSS via CDN** para layout, espaçamento e responsividade rápida, combinado com um arquivo `styles.css` para animações, variáveis CSS e ajustes finos que o Tailwind não cobre bem por padrão (como `scroll-margin-top` e transições de menu).

### Cores via inline style e variáveis CSS
A cor primária `#366899` aparece tanto em variáveis CSS (`:root`) quanto em atributos `style=""` inline. Isso ocorre porque o Tailwind via CDN não permite customização de tema em tempo de build — a solução adotada foi aplicar a cor manualmente nos elementos onde o Tailwind não alcança.

### Menu mobile como modal full-screen
Em vez de um dropdown, o menu mobile ocupa a tela inteira com gradiente azul e links grandes, priorizando usabilidade em toque. A classe `hidden` do Tailwind é manipulada via JavaScript para mostrar/ocultar o modal, com `pointer-events: none` evitando cliques acidentais quando invisível.

### Formulário sem backend
O formulário está preparado para integração com serviços externos (EmailJS, Formspree, ou backend próprio), mas atualmente simula o envio com `setTimeout`. A validação é feita no cliente com regex para e-mail.

### Sem framework JavaScript
Toda a interatividade é feita em **vanilla JS** — adequado para a complexidade atual do projeto e sem overhead desnecessário de frameworks.

---

## 🔗 Links

- **GitHub:** [github.com/FernandoAlvesn](https://github.com/FernandoAlvesn)
- **LinkedIn:** [linkedin.com/in/fernando-alves-de-melo-neto-5a8a7a272](https://www.linkedin.com/in/fernando-alves-de-melo-neto-5a8a7a272/)

---



