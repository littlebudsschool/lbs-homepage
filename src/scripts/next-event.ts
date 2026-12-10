// Home page: "upcoming" is decided when the site is built. This removes any event that has
// ended since, so the first one left is always the next event, and shows a note if none is left.
const list = document.querySelector<HTMLElement>('[data-next-events]');

if (list) {
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: list.dataset.timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

  for (const item of Array.from(list.querySelectorAll<HTMLElement>('[data-event-end]'))) {
    if ((item.dataset.eventEnd ?? '') < today) item.remove();
  }

  const empty = document.querySelector<HTMLElement>('[data-next-events-empty]');
  if (list.children.length === 0) {
    list.hidden = true;
    if (empty) empty.hidden = false;
  }
}

export {};
