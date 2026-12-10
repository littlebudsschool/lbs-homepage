// Mobile menu: the button is hidden in the markup so the links stay usable without JavaScript.
const toggle = document.querySelector<HTMLButtonElement>('.site-nav__toggle');
const list = document.getElementById('site-nav-list');

if (toggle && list) {
  toggle.hidden = false;

  const setOpen = (open: boolean) => toggle.setAttribute('aria-expanded', String(open));

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

export {};
