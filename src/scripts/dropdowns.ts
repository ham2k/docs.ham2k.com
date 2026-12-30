// <details data-dropdown> is a menu: besides opening and closing by itself, it
// closes on Esc and on a click anywhere else.
document.querySelectorAll<HTMLDetailsElement>('details[data-dropdown]').forEach((details) => {
  document.addEventListener('click', (event) => {
    if (!details.contains(event.target as Node)) details.open = false;
  });
  details.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !details.open) return;
    // Inside the phone menu, Esc closes this and leaves the menu open.
    event.preventDefault();
    event.stopPropagation();
    details.open = false;
    details.querySelector('summary')?.focus();
  });
});

// A long menu opens scrolled to the current entry. Starlight's list of headers
// (#starlight__mobile-toc) does the rest by itself, but not this.
document
  .querySelectorAll<HTMLDetailsElement>('details[data-dropdown], #starlight__mobile-toc')
  .forEach((details) => {
    details.addEventListener('toggle', () => {
      if (details.open) details.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
    });
  });
