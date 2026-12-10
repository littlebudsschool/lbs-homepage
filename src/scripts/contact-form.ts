const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
const statusEl = form?.querySelector<HTMLElement>('[data-contact-status]');
const button = form?.querySelector<HTMLButtonElement>('button[type="submit"]');

function show(message: string, state: 'ok' | 'error' | 'pending') {
  if (!statusEl) return;
  statusEl.textContent = message;
  statusEl.dataset.state = state;
}

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const field = (name: string) => String(data.get(name) ?? '').trim();

  if (form.dataset.mode === 'mailto') {
    // No form service configured: hand the message to the visitor's email app.
    const subject = `Message from ${field('name')} via the school website`;
    const body = `${field('message')}\n\n${field('name')}\n${field('email')}`;
    window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    show('Your email app should now open with the message ready to send.', 'ok');
    return;
  }

  if (button) button.disabled = true;
  show('Sending…', 'pending');

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(data)),
    });
    const result = (await response.json()) as { success?: boolean };
    if (!response.ok || !result.success) throw new Error(`Form service responded ${response.status}`);
    form.reset();
    show('Thank you. Your message has been sent.', 'ok');
  } catch {
    show(`Sorry, the message could not be sent. Please email ${form.dataset.email} instead.`, 'error');
  } finally {
    if (button) button.disabled = false;
  }
});

export {};
