// NAVBAR FIXED
window.onscroll = function() {
    const header = document.querySelector('header');
    const fixedNAv = header.offsetTop;
    const toTop = document.querySelector('#to-top');

    if(window.pageYOffset > fixedNAv){
        header.classList.add('navbar-fixed');
        toTop.classList.remove('hidden');
        toTop.classList.add('flex');
    } else {
        header.classList.remove('navbar-fixed');
        toTop.classList.remove('remove');
        toTop.classList.add('hidden');
    }
};

// HAMBURGER

const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');

hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('hamburger-active');
    navMenu.classList.toggle('hidden');
});

// KLIK OUT
window.addEventListener('click', function(e){
    if(e.target != hamburger && e.target != navMenu){
        hamburger.classList.remove('hamburger-active');
        navMenu.classList.toggle('hidden');
    }
});

//DARKMODE
const darkToggle = document.querySelector('#dark-toggle');
const html = document.querySelector('html');

darkToggle.addEventListener('click',function(){
   if (darkToggle.checked) {
    html.classList.add('dark');
    localStorage.theme = 'dark';
   } else {
    html.classList.remove('dark');
    localStorage.theme = 'light';
   }
});

//BUTTON
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("sendBtn");
  const notif = document.getElementById("notif");
  if (btn && notif) {
    btn.addEventListener("click", () => {
      notif.classList.remove("hidden", "opacity-0", "translate-y-5");
      notif.classList.add("opacity-100", "translate-y-0");
      setTimeout(() => {
        notif.classList.add("opacity-0", "translate-y-5");
        setTimeout(() => {
          notif.classList.add("hidden");
        }, 500);
      }, 3000);
    });
  }

//POSISI TOGGLE MODE
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    darkToggle.checked = true;
} else {
    darkToggle.checked = false;
}
});