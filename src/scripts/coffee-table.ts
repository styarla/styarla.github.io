const buttons = document.querySelectorAll<HTMLButtonElement>('button[data-hobby]');
const card = document.getElementById('detailCard')!;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let pending: number | undefined;

function selectHobby(id: string) {
  const story = document.getElementById('story-' + id);
  const icon = document.querySelector('.hotspot[data-hobby="' + id + '"] svg');
  if (!(story instanceof HTMLTemplateElement) || !icon) return;

  for (const button of buttons) {
    const active = button.dataset.hobby === id;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  }

  clearTimeout(pending);
  card.classList.add('is-updating');
  pending = window.setTimeout(() => {
    const content = story.content;
    card.style.setProperty('--accent', story.dataset.accent!);
    card.querySelector('#detailTag')!.textContent = content.querySelector('span')!.textContent;
    card.querySelector('#detailTitle')!.textContent = content.querySelector('h2')!.textContent;
    card.querySelector('#detailText')!.textContent = content.querySelector('p')!.textContent;
    card.querySelector('#detailFact')!.textContent = '"' + content.querySelector('q')!.textContent + '"';
    card.querySelector('#detailIcon')!.replaceChildren(icon.cloneNode(true));
    card.classList.remove('is-updating');
  }, reducedMotion.matches ? 0 : 140);
}

for (const button of buttons) {
  button.addEventListener('click', () => selectHobby(button.dataset.hobby!));
}
