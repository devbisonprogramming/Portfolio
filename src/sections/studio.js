import { site } from '../data/site.js';
import { sectionHead } from '../components/section-head.js';
import { image } from '../components/media.js';

/**
 * Current studio work. Kept short on purpose: the visit figure belongs to the
 * people on the team, so it is one clause in a sentence, never a headline stat.
 */
export function studioSection() {
  const { name, logo, body, note } = site.studio;

  const section = document.createElement('section');
  section.className = 'section studio';
  section.id = 'studio';

  const shell = document.createElement('div');
  shell.className = 'shell';

  shell.appendChild(sectionHead('02', 'Where I work now'));

  const row = document.createElement('div');
  row.className = 'studio__body';

  const copy = document.createElement('div');
  copy.className = 'studio__copy';

  const text = document.createElement('p');
  text.className = 'studio__text';
  text.textContent = body;

  const nda = document.createElement('p');
  nda.className = 'studio__note';
  nda.textContent = note;

  copy.append(text, nda);
  row.append(
    image({ src: logo, label: name, width: 200, height: 200, className: 'studio__logo' }),
    copy
  );

  shell.appendChild(row);
  section.appendChild(shell);
  return section;
}
