const form = document.querySelector('.contacts__form');
const notice = document.querySelector('.contacts__notice');
let noticeTimer;

form.addEventListener('submit', (e) => {
    e.preventDefault(); // отмена реальной отправки

    notice.classList.add('is-visible');

    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => {
        notice.classList.remove('is-visible');
    }, 3000); // окошко исчезает через 3 секунды
});
