const cards = [
  { id: 1, image: '../img/space.png',            date: '21 ДЕК 2026', category: 'СОЛНЦЕ',  title: 'Зимнее солнцестояние', description: 'Самый короткий день года в Северном полушарии.', details: `
    21 декабря Солнце достигает самой южной точки своей видимой траектории. 
    В Северном полушарии это самый короткий день и самая длинная ночь в году. 
    После солнцестояния световой день начинает постепенно прибавляться — астрономическая зима уступает весне.` },
  { id: 2, image: '../img/Ursid-peak.png',       date: '22 ДЕК 2026', category: 'МЕТЕОРЫ', title: 'Пик Урсид',            description: 'Метеоры из Малой Медведицы. Яркая Луна затруднит наблюдение.', details: `
    Метеорный поток из созвездия Малой Медведицы. В пик активности 
    можно увидеть до 10 метеоров в час, 
    а при всплесках — значительно больше. 
    Наблюдениям будет мешать яркая Луна (освещённость около 95–98%), 
    поэтому лучше смотреть в ту часть неба, 
    где Луна ниже или скрыта рельефом, 
    и выбирать места вдали от городской засветки.` },
  { id: 3, image: '../img/ColdMoon.png',         date: '24 ДЕК 2026', category: 'ЛУНА',    title: 'Холодная Луна',        description: 'Последнее полнолуние года совпадёт с суперлунием.', details: `
    Декабрьское полнолуние, которое в 2026 году совпадает с прохождением Луной перигея (ближайшей к Земле точки орбиты), 
    из‑за чего оно считается суперлунием: 
    Луна выглядит примерно на 8% крупнее и на 16% ярче обычной. 
    Название «Холодная Луна» отражает восприятие декабря как времени усиливающихся морозов.`},
  { id: 4, image: '../img/Quadrantid-peak.png',  date: '3-4 ЯНВ 2027', category: 'МЕТЕОРЫ', title: 'Пик Квадрантид',      description: 'Яркие метеоры поток с коротким пиком. Ищи вдали от городских огней.', details: `
    Яркий, но короткий по продолжительности метеорный поток с радиантом в районе созвездия Волопаса. 
    При благоприятных условиях можно наблюдать до 100–120 метеоров в час. 
    В 2027 году наблюдениям почти ничего не мешает: 
    Луна будет в фазе тонкого убывающего серпа, а пик приходится на предрассветные часы, 
    когда радиант поднимается высоко над горизонтом.`},
  { id: 5, image: '../img/newmoon.png',          date: '7 ЯНВ 2027',  category: 'ЛУНА',    title: 'Новолуние',            description: 'Тёмное небо — хороший повод поискать слабые объекты и туманности.', details: `
    В эту фазу Луна практически не видна на ночном небе, 
    благодаря чему фон становится максимально тёмным: 
    это удачное время для поиска слабых звёзд, туманностей и звёздных скоплений, особенно вдали от городов. `},
  { id: 6, image: '../img/moon.png',             date: '22 ЯНВ 2027', category: 'ЛУНА',    title: 'Волчья Луна',          description: 'Первое полнолуние года. Прозвиобработ «волчья» Луна поднимается над горизонтом.', details:`
    Традиционное название первого полнолуния года.
    В 2027 году оно тоже окажется близким к перигею и будет считаться суперлунием. 
    Хороший момент, чтобы понаблюдать, как полная Луна поднимается над горизонтом: 
    из‑за атмосферной рефракции и оптических эффектов она может казаться крупнее и приобретать тёплый оттенок. `}
];

const cardsContainer = document.querySelector('.cards__list');

function createCardHTML(item) {
  return `
    <li class="cards__list_card" data-id="${item.id}">
      <img src="${item.image}" class="cards__list_img" alt="${item.title}">
      <div class="cards__list_meta"><span class ="cards__list_meta_date">${item.date}</span> · ${item.category}</div>
      <h3 class="cards__list_title">${item.title}</h3>
      <p class="cards__list_desc">${item.description}</p>
    </li>
  `;
}

function renderCards(data, container) {
  const html = data.map(item => createCardHTML(item)).join('');
  container.innerHTML = html;
}

renderCards(cards, cardsContainer);






const modal = document.querySelector('.modal');
const modalClose = modal.querySelector('.modal__close');
const modalOverlay = modal.querySelector('.modal__overlay');

function openModal(item) {
  modal.querySelector('.modal__img').src = item.image;
  modal.querySelector('.modal__img').alt = item.title;
  modal.querySelector('.modal__date').textContent = item.date;
  modal.querySelector('.modal__category').textContent = item.category;
  modal.querySelector('.modal__title').textContent = item.title;
  modal.querySelector('.modal__desc').textContent = item.details;
  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
}

// Закрытие по крестику (с остановкой всплытия)
modalClose.addEventListener('click', (e) => {
  e.stopPropagation(); // чтобы клик не ушёл в карточку
  closeModal();
});

// Закрытие по оверлею
modalOverlay.addEventListener('click', closeModal);

// Закрытие по Esc
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Открытие по карточке
cardsContainer.addEventListener('click', (e) => {
  const card = e.target.closest('.cards__list_card');
  if (!card) return;
  const item = cards.find(c => c.id === Number(card.dataset.id));
  if (item) openModal(item);
});