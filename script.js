// Небольшая логика: меню, modal проекта, копирование email, год в футере
document.addEventListener('DOMContentLoaded', () => {
  const EMAIL = 'tixon2435@gmail.com';
  const PHONE = '+79803066422';

  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Menu toggle (mobile)
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  menuToggle?.addEventListener('click', () => {
    const shown = nav.style.display === 'flex';
    nav.style.display = shown ? '' : 'flex';
  });

  // Project modal
  const cards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTech = document.getElementById('modal-tech');
  const modalLink = document.getElementById('modal-link');
  const modalClose = document.getElementById('modal-close');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.dataset.title || 'Проект';
      const desc = card.dataset.desc || '';
      const tech = card.dataset.tech || '';
      const link = card.dataset.link || '#';

      modalTitle.textContent = title;
      modalDesc.textContent = desc;
      modalTech.textContent = tech;
      modalLink.href = link;
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  modalClose?.addEventListener('click', () => modal.setAttribute('aria-hidden', 'true'));
  modal?.addEventListener('click', e => {
    if (e.target === modal) modal.setAttribute('aria-hidden', 'true');
  });

  // Copy email
  const copyBtn = document.getElementById('copy-email');
  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyBtn.textContent = 'Скопировано!';
      setTimeout(() => (copyBtn.textContent = 'Копировать email'), 1800);
    } catch (err) {
      alert('Не удалось скопировать. Email: ' + EMAIL);
    }
  });

  // Simple contact form handler — оставляем mailto по умолчанию.
  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (e) => {
    // Для полноценной отправки подключите backend или сервис (Formspree, Netlify Forms и т.д.)
    // Оставляю стандартное поведение mailto (action="mailto:...").
  });
});