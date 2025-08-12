//2차메뉴
$(".gnb>li").hover(function () {
    $(this).find(".depth2").stop().fadeToggle();
});

//search
$(".btn_search").click(function () {
    $(".search").fadeIn();
});
$(".search_close").click(function () {
    $(".search").fadeOut();
});

//mgnb
$(".btn_ham").click(function () {
    $(".dim").fadeIn();
    $(".mgnb_wrap").animate({ "right": "0" }, 1000);
});
$(".mgnb_close").click(function () {
    $(".dim").fadeOut();
    $(".mgnb_wrap").animate({ "right": "-100%" }, 1000);
});

// visual
const visual_list = new Swiper(".visual_list", {
    effect: "fade",
    pagination: { // 동그라미 이동방향
        el: ".swiper-pagination",
        type: "fraction", //버튼 종류 설명 "bullets" | "fraction" | "progressbar"
    },
    clickable: true, // 버튼 클릭 여부
    navigation: { // 양옆에 < >
        nextEl: ".swiper-button-next", //다음버튼
        prevEl: ".swiper-button-prev", //이전버튼
    },
});

//about_txt_list
const about_txt_list = new Swiper(".about_txt_list", {
    effect: "fade",
    fadeEffect: { //배경이 투명할 경우
        crossFade: true
    },
});
//about_img_img
const about_img_list = new Swiper(".about_img_list", {
    pagination: { // 동그라미 이동방향
        el: ".swiper-pagination",
        type: "bullets", //버튼 종류 설명 "bullets" | "fraction" | "progressbar"
        clickable: true, // 버튼 클릭 여부
    },
    autoplay: { // 자동슬라이드
        delay: 3000, // 3초 대기시간
        disableOnInteraction: false, //스와이프 후 자동 재생 비활성화 되지 않음
    },
    loop: true,
});

//슬라이드 연결
about_txt_list.controller.control = about_img_list
about_img_list.controller.control = about_txt_list

//prd_list
const prd_list = new Swiper(".prd_list", {
    slidesPerView: 1, //breakpoints 사용하는순간 모바일
    breakpoints: {
        750: {
            slidesPerView: 2
        },
        1200: {
            slidesPerView: 3
        },
    },
    centeredSlides: true,
    loop: true,
    navigation: { // 양옆에 < >
        nextEl: ".prd-next", //다음버츤
        prevEl: ".prd-prev", //이전버튼
    },
});

//collection
$(".collection ul li").click(function () {
    $(this).addClass("active").siblings().removeClass("active");
});