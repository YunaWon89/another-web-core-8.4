document.addEventListener('DOMContentLoaded', function () {
    const toggleBtn = document.getElementById('toggleBtn');
const text = toggleBtn.querySelector('.text');
function checkWidth() {
    if (window.innerWidth >= 1120) {
        toggleBtn.classList.add('active');
        text.textContent = 'Скрыть';
    } else {
        toggleBtn.classList.remove('active');
        text.textContent = 'Показать все'
    }
}
checkWidth();

window.addEventListener('resize', checkWidth);
});

document.addEventListener('DOMContentLoaded', function(){
    let swiper = null;
    function initSwiper() {
        if (window.innerWidth < 768 && swiper === null) {
            swiper = new Swiper('.mySwiper', {
                slidesPerView: 1.2,
                spaceBetween: 10,
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
            });
        }
   
    if (window.innerWidth >=768 && swiper !== null) {
        swiper.destroy(true,true);
        swiper = null;
     }
    }
initSwiper();
window.addEventListener('resize', initSwiper);
});

/*const swiper = new Swiper('.mySwiper', {
    slidesPerView:1,
    spaceBetween:10,

    pagination:{
        el: '.swiper-pagination',
        clickable: true,
    },
});*/