const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav'); 
const icon = menuBtn.querySelector('i');
const lightbox = GLightbox();

menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
     // Update ARIA
    menuBtn.setAttribute('aria-expanded', isOpen);

    // Toggle icon between bars and X
    if (isOpen) {
        icon.classList.replace('fa-bars', 'fa-xmark');
        console.log("Menu opened");
    } else {
        icon.classList.replace('fa-xmark', 'fa-bars');
        console.log("Menu closed");
    }
});




