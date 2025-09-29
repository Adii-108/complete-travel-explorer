let searchbtn = document.getElementById('search-btn');
let searchbar = document.querySelector('.search-bar-container');
let formBtn = document.getElementById('login-btn');
let loginForm = document.querySelector('.login-form-container');
let formClose = document.getElementById('form-close');
let menu = document.querySelector('#menu-bar');
let navbarr = document.querySelector('.navbar');
let videoBtn = document.querySelectorAll('.vid-btn');

window.onscroll = ()=>{
    searchbtn.classList.remove('fa-times');
    searchbar.classList.remove('active');
    menu.classList.remove('fa-times');
    navbarr.classList.remove('active');
    loginForm.classList.remove('active');
}

menu.addEventListener('click', ()=>{
    menu.classList.toggle('fa-times');
    navbarr.classList.toggle('active');
    loginForm.classList.remove('active');
});

searchbtn.addEventListener('click', ()=>{
    searchbtn.classList.toggle('fa-times');
    searchbar.classList.toggle('active');
});

formBtn.addEventListener('click', ()=>{
    loginForm.classList.add('active');
});

formClose.addEventListener('click', ()=>{
    loginForm.classList.remove('active');
});

videoBtn.forEach(btn =>{
    btn.addEventListener('click', ()=>{
        document.querySelector('.controls .active').classList.remove('active');
        btn.classList.add('active');
        let src = btn.getAttribute('data-src');
        document.querySelector('#video-slider').src = src;
    });
});

var swiper = new Swiper(".review-slider", {
    spaceBetween: 20,
    loop:true,
    autoplay:{
        delay:2500,
        disableOnInteraction:false,
    },
    breakpoints:{
        640:{
            slidesPerView:1,
        },
        768:{
            slidesPerView:2,
        },
        1024:{
            slidesPerView:3,
        },
    },
});