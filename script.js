

// ============================================
// Menu Mobile - Navegação Tela Cheia
// ============================================

const menuToggle = document.getElementById("botao-menu-mobile");
const menuModal = document.getElementById("menu-mobile");
const closeMenu = document.getElementById("botao-fechar-menu");

// Abrir menu ao clicar no hamburger
menuToggle.addEventListener('click', () => {
    menuModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Previne scroll
});

// Fechar menu ao clicar no X
closeMenu.addEventListener('click', () => {
    menuModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

// Fechar menu ao clicar em um link
const menuLinks = menuModal.querySelectorAll('nav a');
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    });
});

// Fechar menu ao pressionar ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menuModal.classList.contains('hidden')) {
        menuModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
});

// ============================================
// Scroll suave para links internos
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Formulário de Contato
// ============================================
const contactForm = document.getElementById('formulario-contato');
const successMessage = document.getElementById('mensagem-sucesso');
const errorMessage = document.getElementById('mensagem-erro');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Obter valores do formulário
        const name = document.getElementById('campo-nome').value.trim();
        const email = document.getElementById('campo-email').value.trim();
        const subject = document.getElementById('campo-assunto').value.trim();
        const message = document.getElementById('campo-mensagem').value.trim();

        // Validação básica
        if (!name || !email || !subject || !message) {
            showError();
            return;
        }

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError();
            return;
        }

        try {
            // Simular envio (em produção, integrar com serviço de email)
            console.log('Formulário pronto para envio:', { name, email, subject, message });
            
            // Aqui você pode integrar com:
            // 1. EmailJS (https://www.emailjs.com/)
            // 2. Um backend Node.js/Express
            // 3. Um serviço como Formspree (https://formspree.io/)

            // Por enquanto, apenas simulamos o sucesso
            await new Promise(resolve => setTimeout(resolve, 1000));

            showSuccess();
            contactForm.reset();
        } catch (error) {
            console.error('Erro ao enviar:', error);
            showError();
        }
    });
}

function showSuccess() {
    successMessage.classList.remove('hidden');
    errorMessage.classList.add('hidden');
    setTimeout(() => {
        successMessage.classList.add('hidden');
    }, 5000);
}

function showError() {
    errorMessage.classList.remove('hidden');
    successMessage.classList.add('hidden');
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 5000);
}