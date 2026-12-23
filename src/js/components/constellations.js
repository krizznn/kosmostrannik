const SIGNS = [
    {
        key: 'aries',
        name: 'Овен',
        about: 'Первое зодиакальное созвездие. Его самые яркие звёзды — Гамаль и Шератан. Легенда связывает Овна с золотым руном, за которым отправились аргонавты.',
    },
    {
        key: 'taurus',
        name: 'Телец',
        about: 'Солнце входит в Альдебаран, а чуть выше — Плеяды, красивое рассеянное скопление полусотни звёзд. Созвездие Тельца хорошо видно зимой.',
    },
    {
        key: 'gemini',
        name: 'Близнецы',
        about: 'Созвездие получило название в честь братьев Кастора и Поллукса — двух самых ярких его звёзд. Рядом проходит Млечный Путь.',
    },
    {
        key: 'cancer',
        name: 'Рак',
        about: 'Самое тусклое зодиакальное созвездие. В его центре находится рассеянное звёздное скопление Ясли, которое видно невооружённым глазом.',
    },
    {
        key: 'leo',
        name: 'Лев',
        about: 'Одно из самых заметных созвездий зимнего неба. Его главная звезда — Регул, «сердце льва», — расположена почти точно на пути Солнца.',
    },
    {
        key: 'virgo',
        name: 'Дева',
        about: 'Второе по размеру созвездие неба. Его ярчайшая звезда — Спика, что в переводе означает «колос». Рядом находится скопление галактик Дева.',
    },
    {
        key: 'libra',
        name: 'Весы',
        about: 'Единственное «неодушевлённое» зодиакальное созвездие.',
    },
    {
        key: 'scorpio',
        name: 'Скорпион',
        about: 'Яркое созвездие южного неба с красной звездой Антарес — «соперником Марса». Оно видно невысоко над горизонтом и только в конце лета.',
    },
    {
        key: 'sagittarius',
        name: 'Стрелец',
        about: 'В этом направлении находится центр нашей Галактики. Созвездие богато туманностями и звёздными скоплениями, такими как Лагуна и Туманность Омега.',
    },
    {
        key: 'capricorn',
        name: 'Козерог',
        about: 'Слабое созвездие осеннего неба, известное с древности. Через него проходит небесный экватор в точке зимнего солнцестояния.',
    },
    {
        key: 'aquarius',
        name: 'Водолей',
        about: 'Созвездие осеннего неба, связанное с мифом о Ганимеде, вливающем воду из сосуда. Здесь находятся несколько планетарных туманностей.',
    },
    {
        key: 'pisces',
        name: 'Рыбы',
        about: 'Созвездие поздней осени и зимы. В нём находится точка весеннего равноденствия — место, где Солнце пересекает небесный экватор.',
    },
];

// ===== состояние =====
let current = SIGNS.findIndex(s => s.key === 'taurus'); // старт: Телец 

// ===== элементы =====
const box = document.getElementById('constellation-box');
const nameEl = document.querySelector('.constellations__text_h2');
const aboutEl = document.querySelector('.constellations__text_p');
const counterEl = document.querySelector('.constellations__counter_current');
const prevBtn = document.getElementById('prev-sign');
const nextBtn = document.getElementById('next-sign');
const signBtns = document.querySelectorAll('.constellations__ring_sign');

// ===== отрисовка =====
function render(index) {
    const sign = SIGNS[index];

    // картинка созвездия
    box.innerHTML = `<img src="../img/${sign.key}.svg" alt="Созвездие «${sign.name}»">`;

    // текст
    nameEl.textContent = sign.name;
    aboutEl.textContent = sign.about;

    // подсветка активного знака на кольце
    signBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.sign === sign.key);
    });

    current = index;
}

// ===== стрелки (зацикленные) =====
prevBtn.addEventListener('click', () => {
    render((current - 1 + SIGNS.length) % SIGNS.length);
});

nextBtn.addEventListener('click', () => {
    render((current + 1) % SIGNS.length);
});

// ===== кнопки-знаки на кольце =====
signBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const index = SIGNS.findIndex(s => s.key === btn.dataset.sign);
        if (index !== -1) render(index);
    });
});

render(current);