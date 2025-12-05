document.addEventListener('DOMContentLoaded', () => {
    const nextBtn = document.getElementById('next');
    const prevBtn = document.getElementById('prev');
    const carousel = document.querySelector('.carousel');
    const list = carousel.querySelector('.list');
    const thumbnails = carousel.querySelector('.thumbnail');
    const timeBar = document.querySelector('.time');

    const timeRunning = 300;   // animasiya müddəti (ms)
    const timeAutoNext = 7000; // avtomatik növbəti slayd (ms)

    let isAnimating = false;
    let autoRunTimeout;

    // İlk elementi aktiv et
    const listItems = list.querySelectorAll('.item');
    const thumbItems = thumbnails.querySelectorAll('.item');
    if (listItems.length > 0) listItems[0].classList.add('active');
    if (thumbItems.length > 0) thumbItems[0].classList.add('active');

    function updateActive() {
        const listItems = list.querySelectorAll('.item');
        const thumbItems = thumbnails.querySelectorAll('.item');

        listItems.forEach((item, idx) => item.classList.toggle('active', idx === 0));
        thumbItems.forEach((item, idx) => item.classList.toggle('active', idx === 0));
    }

    function resetAnimation() {
        carousel.classList.remove('next', 'prev');
        timeBar.style.width = '100%';
        timeBar.style.transition = `width ${timeAutoNext}ms linear`;
        setTimeout(() => {
            timeBar.style.width = '0%';
        }, 50);
    }

    function moveNext() {
        if (isAnimating) return;
        isAnimating = true;

        carousel.classList.add('next');

        const firstItem = list.querySelector('.item:first-child');
        const firstThumb = thumbnails.querySelector('.item:first-child');

        setTimeout(() => {
            list.appendChild(firstItem);
            thumbnails.appendChild(firstThumb);
            carousel.classList.remove('next');
            isAnimating = false;
            updateActive();
            resetAutoRun();
        }, timeRunning);
    }

    function movePrev() {
        if (isAnimating) return;
        isAnimating = true;

        carousel.classList.add('prev');

        const lastItem = list.querySelector('.item:last-child');
        const lastThumb = thumbnails.querySelector('.item:last-child');

        setTimeout(() => {
            list.prepend(lastItem);
            thumbnails.prepend(lastThumb);
            carousel.classList.remove('prev');
            isAnimating = false;
            updateActive();
            resetAutoRun();
        }, timeRunning);
    }

    function resetAutoRun() {
        clearTimeout(autoRunTimeout);
        timeBar.style.transition = 'none';
        timeBar.style.width = '100%';
        setTimeout(() => {
            timeBar.style.transition = `width ${timeAutoNext}ms linear`;
            timeBar.style.width = '0%';
        }, 50);
        autoRunTimeout = setTimeout(() => {
            moveNext();
        }, timeAutoNext);
    }

    nextBtn.addEventListener('click', moveNext);
    prevBtn.addEventListener('click', movePrev);

    // Klaviatura oxları ilə idarəetmə
    window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            moveNext();
        } else if (e.key === 'ArrowLeft') {
            movePrev();
        }
    });

    // Mouse wheel ilə idarəetmə
    window.addEventListener('wheel', (e) => {
        if (e.deltaY < 0) {
            movePrev();
        } else if (e.deltaY > 0) {
            moveNext();
        }
    }, { passive: true });

    // İlk avtomatik irəliləyiş
    resetAutoRun();
});
