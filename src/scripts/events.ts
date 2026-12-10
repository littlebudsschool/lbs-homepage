// The page is static, so "upcoming" is decided at build time. This re-checks against
// today's date and moves any event that has since ended into the past list.
const root = document.querySelector<HTMLElement>('[data-events-root]');

if (root) {
  const upcoming = root.querySelector<HTMLElement>('[data-events="upcoming"]');
  const past = root.querySelector<HTMLElement>('[data-events="past"]');
  const empty = root.querySelector<HTMLElement>('[data-events-empty]');
  const pastSection = root.querySelector<HTMLElement>('[data-events-past-section]');

  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: root.dataset.timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

  if (upcoming && past) {
    // Upcoming is sorted soonest first, so prepending in order leaves the most recent at the top of past.
    for (const card of Array.from(upcoming.querySelectorAll<HTMLElement>('[data-event-end]'))) {
      if ((card.dataset.eventEnd ?? '') < today) past.prepend(card);
    }
    if (empty) empty.hidden = upcoming.children.length > 0;
    if (pastSection) pastSection.hidden = past.children.length === 0;
  }
}

export {};
