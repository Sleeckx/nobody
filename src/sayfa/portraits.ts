import portraits from '../../docs/ages.jpg?inline';
import { SOZ, type Dil } from './dil.ts';
import { ADAM_YAS } from '../yas/yas.ts';
import './portraits.css';

const wordmark = document.querySelector('#soz svg')?.cloneNode(true);
const ages = [8, 24, 58, 90];
const captions: Record<Dil, string> = {
  en: 'Still portraits', tr: 'Durağan portreler', es: 'Retratos estáticos',
  zh: '静态肖像', ja: '静止画のポートレート',
};

// Only offer the four stills the repository provides when live rendering fails.
export function showPortraits(panel: HTMLElement, language: Dil): void {
  const copy = SOZ[language];
  panel.setAttribute('role', 'group');
  panel.setAttribute('aria-label', copy.baslik);
  panel.classList.add('portraits');
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = captions[language];
  details.append(summary, ...panel.childNodes);
  details.open = !!details.querySelector('button');

  const image = document.createElement('div');
  image.className = 'still';
  image.setAttribute('role', 'img');
  image.style.backgroundImage = 'url("' + portraits + '")';
  const heading = document.createElement('h1');
  heading.setAttribute('aria-label', copy.baslik);
  heading.append(wordmark || copy.baslik);

  const choices = document.createElement('fieldset');
  choices.setAttribute('aria-label', copy.yas);
  const age = Number(new URLSearchParams(location.search).get('yas')) || ADAM_YAS;
  const nearest = ages.reduce((a, b) => Math.abs(b - age) < Math.abs(a - age) ? b : a);
  ages.forEach((value, index) => {
    const label = document.createElement('label');
    const radio = document.createElement('input');
    const name = copy.yasDeger.replace('{n}', String(value));
    radio.type = 'radio';
    radio.name = 'portrait-age';
    radio.value = String(value);
    radio.setAttribute('aria-label', name);
    const select = () => {
      image.style.backgroundPositionX = (100 * index / (ages.length - 1)) + '%';
      image.setAttribute('aria-label', copy.baslik + ', ' + name);
    };
    radio.addEventListener('change', select);
    radio.checked = value === nearest;
    if (radio.checked) select();
    label.append(radio, String(value));
    choices.append(label);
  });
  panel.append(image, heading, choices, details);
}
