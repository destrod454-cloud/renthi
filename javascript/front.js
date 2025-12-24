const heroImages = [
    '../image/apt1.jpg',
    '../image/apt2.jpg',
    '../image/apt3.jpg'
];

let currentIndex = 0;
const heroSection = document.querySelector('.Hero');

// Create overlay for smooth fade
const overlay = document.createElement('div');
overlay.style.position = 'absolute';
overlay.style.top = '0';
overlay.style.left = '0';
overlay.style.width = '100%';
overlay.style.height = '100%';
overlay.style.backgroundSize = 'cover';
overlay.style.backgroundPosition = 'center';
overlay.style.transition = 'opacity 1s ease-in-out';
overlay.style.zIndex = '0';
overlay.style.opacity = '0';

// ⭐ Simple right-side fade
overlay.style.maskImage = 'linear-gradient(to left, black 70%, transparent)';
overlay.style.webkitMaskImage = 'linear-gradient(to left, black 70%, transparent)';

heroSection.appendChild(overlay);

// Banner stays above
const heroBanner = heroSection.querySelector('.hero-banner');
heroBanner.style.position = 'relative';
heroBanner.style.zIndex = '1';

// Initial background
heroSection.style.backgroundImage = `url(${heroImages[0]})`;

function changeHeroImage() {
    currentIndex = (currentIndex + 1) % heroImages.length;

    overlay.style.backgroundImage = `url(${heroImages[currentIndex]})`;
    overlay.style.opacity = '1';

    setTimeout(() => {
        heroSection.style.backgroundImage = `url(${heroImages[currentIndex]})`;
        overlay.style.opacity = '0';
    }, 1000);
}

setInterval(changeHeroImage, 5000);
