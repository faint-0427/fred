AOS.init({
  duration: 1000,
});


const banner_list = new Swiper(".banner_list", {
  loop: true, //슬라이드 반복재생
  pagination: {
    el: ".swiper-pagination",
    type: "progressbar", // 버튼 종류 설정 'bullets' 'fraction' 'progressbar'
  },
});
//menu
const menu_list = new Swiper(".menu_list", {
  slidesPerView: 1.5, //[centeredSlides: true,]는 짝수 일 때 잘려서 보임
  breakpoints: {
    750: {
      slidesPerView: 2.5,
    },

    1200: {
      slidesPerView: 4,
    },
  },
  centeredSlides: true, //기본값 false swiper-centered
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
});
/* slidesPerView+loop(true)같이 옵션을 추가할 경우 
slidesPerView를 4개로 설정했다면
4*2의 갯수만큼 .swiper-slide가 있어야함*/

