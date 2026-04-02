// =============================================
// SITEFÁCIL — JAVASCRIPT GLOBAL
// =============================================

// ── MENU HAMBURGER ──
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Fechar ao clicar em link
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// ── MARCAR LINK ATIVO NO MENU ──
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ── ANIMAÇÃO DE ENTRADA (Intersection Observer) ──
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => observer.observe(el));
}

// ── TYPEWRITER EFFECT (apenas no hero da home) ──
const typewriterEl = document.querySelector('.typewriter');
if (typewriterEl) {
  const text = typewriterEl.dataset.text || typewriterEl.textContent;
  typewriterEl.textContent = '';
  let i = 0;
  const speed = 55;

  function type() {
    if (i < text.length) {
      typewriterEl.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  // Pequeno delay antes de começar
  setTimeout(type, 400);
}

// ── FORMULÁRIO EMAILJS (orcamento.html) ──
const orcamentoForm = document.getElementById('orcamento-form');
if (orcamentoForm) {

  // Inicializar EmailJS
  // SUBSTITUA "SEU_PUBLIC_KEY_AQUI" pela sua chave pública do EmailJS
  emailjs.init("SEU_PUBLIC_KEY_AQUI");

  orcamentoForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = this.querySelector('button[type="submit"]');
    const errorMsg = document.getElementById('form-error');
    btn.textContent = 'Enviando...';
    btn.disabled = true;
    if (errorMsg) errorMsg.style.display = 'none';

    // SUBSTITUA pelos seus IDs do EmailJS
    // Service ID: encontrado em Email Services no painel do EmailJS
    // Template ID: encontrado em Email Templates no painel do EmailJS
    emailjs.sendForm('SEU_SERVICE_ID', 'SEU_TEMPLATE_ID', this)
      .then(() => {
        // Sucesso: esconde formulário e mostra mensagem
        document.getElementById('form-wrapper-inner').style.display = 'none';
        document.getElementById('form-success').style.display = 'block';
      })
      .catch((error) => {
        // Erro: mostra mensagem de erro
        console.error('EmailJS error:', error);
        if (errorMsg) errorMsg.style.display = 'block';
        btn.textContent = 'ENVIAR ORÇAMENTO →';
        btn.disabled = false;
      });
  });
}

// ── NAVBAR: adiciona sombra ao fazer scroll ──
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  }
});
