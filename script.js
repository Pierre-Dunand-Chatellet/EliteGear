document.addEventListener("DOMContentLoaded", () => {
    const showcase = document.getElementById('showcase');
    const carousel = document.getElementById('carousel');

    if (!showcase || !carousel) return;

    const cardCount = carousel.children.length;
    const step = 360 / cardCount;
    const lastIndex = cardCount - 1;

    function update() {
        const sectionTop = showcase.offsetTop;
        const sectionScrollableHeight = showcase.offsetHeight - window.innerHeight;
        const scrolledInsideSection = window.scrollY - sectionTop;

        let index;
        if (scrolledInsideSection < 0) {
            index = 0;
        } else if (scrolledInsideSection > sectionScrollableHeight) {
            index = lastIndex;
        } else {
            const progress = scrolledInsideSection / sectionScrollableHeight;
            index = Math.round(progress * lastIndex);
        }

        carousel.style.transform = `rotateY(${-index * step}deg)`;
    }

    let pending = false;
    window.addEventListener('scroll', () => {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            pending = false;
            update();
        });
    });

    window.addEventListener('resize', update);
    update();
});
