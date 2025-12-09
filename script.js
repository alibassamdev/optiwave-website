// ===== Navbar Scroll =====
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if(window.scrollY > 50){
        nav.classList.remove('transparent');
        nav.classList.add('solid');
    } else {
        nav.classList.remove('solid');
        nav.classList.add('transparent');
    }
});

// ===== Scroll Fade-in Animation =====
const faders = document.querySelectorAll('.service-box, .port-card');

const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer){
    entries.forEach(entry => {
        if(!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});
