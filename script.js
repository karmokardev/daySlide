// Add micro-animations and interactions
document.addEventListener('DOMContentLoaded', () => {
    // Subtle parallax effect on mouse move
    const container = document.querySelector('.container');
    const character = document.querySelector('.character-image');
    const gameInfo = document.querySelector('.game-info');

    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        if (character) {
            character.style.transform = `translate(${-x * 2}px, ${-y * 2}px)`;
        }

        if (gameInfo) {
            gameInfo.style.transform = `translate(${x}px, ${y}px)`;
        }
    });

    // Create subtle particles in background
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const dot = document.createElement('div');
        dot.style.position = 'absolute';
        dot.style.width = Math.random() * 3 + 'px';
        dot.style.height = dot.style.width;
        dot.style.backgroundColor = 'rgba(255,255,255,0.3)';
        dot.style.borderRadius = '50%';
        dot.style.left = Math.random() * 100 + '%';
        dot.style.top = Math.random() * 100 + '%';
        dot.style.boxShadow = '0 0 10px rgba(255,255,255,0.5)';
        dot.style.animation = `float ${Math.random() * 5 + 5}s linear infinite`;
        dot.style.opacity = Math.random() * 0.5;

        particlesContainer.appendChild(dot);
    }

    // Timeline interactivity
    const months = document.querySelectorAll('.month');
    const largeDay = document.querySelector('.day');
    const largeMonthLabel = document.querySelector('.month-label');
    const gameInfoTitle = document.querySelector('.title');
    const platformsEl = document.querySelector('.platforms');
    const characterImage = document.querySelector('.character-image');

    // Detailed mock data for different months
    const monthData = {
        'January': { day: '15', title: 'Cyberpunk: Neon Nights', img: 'assets/char_green.png', filter: 'drop-shadow(0 0 30px rgba(147, 112, 219, 0.3))', platforms: '<span>PC</span> &bull; <span>PS5</span>' },
        'February': { day: '28', title: 'Red Faction: Ignition', img: 'assets/char_red.png', filter: 'drop-shadow(0 0 30px rgba(147, 112, 219, 0.3))', platforms: '<span>Xbox Series X/S</span> &bull; <span>PC</span>' },
        'March': { day: '12', title: 'Ethereal: Void Walker', img: 'assets/char_blue.png', filter: 'drop-shadow(0 0 30px rgba(147, 112, 219, 0.3))', platforms: '<span>PS5</span> &bull; <span>PS4</span>' },
        'April': { day: '04', title: 'Destiny 2: Lightfall', img: 'assets/character.png', filter: 'drop-shadow(0 0 30px rgba(147, 112, 219, 0.3)) saturate(1.5)', platforms: '<span>All Platforms</span>' },
        'May': { day: '03', title: 'Destiny 2: Season of the<br>Splicer', img: 'assets/character.png', filter: 'drop-shadow(0 0 30px rgba(147, 112, 219, 0.3))', platforms: '<span>PlayStation 5</span> &bull; <span>Xbox Series X/S</span> &bull; <span>PlayStation 4</span> &bull; <span>Xbox One</span> &bull; <span>PC</span>' },
        'June': { day: '21', title: 'Neon Phantom: Update', img: 'assets/char_green.png', filter: 'hue-rotate(90deg) drop-shadow(0 0 30px rgba(147, 112, 219, 0.3))', platforms: '<span>PC</span>' },
        'July': { day: '07', title: 'Firestorm Protocol', img: 'assets/char_red.png', filter: 'hue-rotate(-70deg) drop-shadow(0 0 30px rgba(147, 112, 219, 0.3))', platforms: '<span>Xbox Series X/S</span>' },
        'August': { day: '18', title: 'Astral Plane: Journey', img: 'assets/char_blue.png', filter: 'hue-rotate(150deg) drop-shadow(0 0 30px rgba(147, 112, 219, 0.3))', platforms: '<span>PS5</span> &bull; <span>PC</span>' },
        'September': { day: '09', title: 'Splicer: Aftermath', img: 'assets/character.png', filter: 'hue-rotate(-120deg) drop-shadow(0 0 30px rgba(147, 112, 219, 0.3))', platforms: '<span>All Platforms</span>' },
        'October': { day: '31', title: 'Halloween Event:<br>Shadows', img: 'assets/char_green.png', filter: 'hue-rotate(220deg) saturate(2) drop-shadow(0 0 30px rgba(147, 112, 219, 0.3))', platforms: '<span>PC</span> &bull; <span>PS5</span>' }
    };

    let currentMonthIndex = 4; // 'May' is the default active element
    let isScrolling = false;

    months.forEach((month, index) => {
        month.addEventListener('click', () => {
            if (!month.classList.contains('active-month')) {
                currentMonthIndex = index; // Sync scroll index

                // Remove active class from all
                months.forEach(m => m.classList.remove('active-month'));
                // Add to clicked
                month.classList.add('active-month');

                // Fetch data for clicked month
                const monthName = month.textContent.trim();
                const data = monthData[monthName] || monthData['May'];

                // Add a smooth visual fade effect out
                largeDay.style.transition = 'opacity 0.15s ease';
                largeMonthLabel.style.transition = 'opacity 0.15s ease';
                gameInfoTitle.style.transition = 'opacity 0.15s ease';
                platformsEl.style.transition = 'opacity 0.15s ease';
                characterImage.style.transition = 'opacity 0.15s ease, filter 0.5s ease';

                largeDay.style.opacity = '0';
                largeMonthLabel.style.opacity = '0';
                gameInfoTitle.style.opacity = '0';
                platformsEl.style.opacity = '0';
                characterImage.style.opacity = '0';
                characterImage.style.filter = 'blur(10px) drop-shadow(0 0 30px rgba(147, 112, 219, 0.3))';

                // Swap content and fade back in
                setTimeout(() => {
                    largeMonthLabel.textContent = monthName;
                    largeDay.textContent = data.day;
                    gameInfoTitle.innerHTML = data.title;
                    platformsEl.innerHTML = data.platforms;
                    characterImage.src = data.img;

                    largeDay.style.opacity = '1';
                    largeMonthLabel.style.opacity = '1';
                    gameInfoTitle.style.opacity = '1';
                    platformsEl.style.opacity = '1';
                    characterImage.style.opacity = '1';
                    characterImage.style.filter = data.filter || 'drop-shadow(0 0 30px rgba(147, 112, 219, 0.3))';
                }, 150);
            }
        });
    });

    // Implement mouse wheel scroll system
    window.addEventListener('wheel', (e) => {
        if (isScrolling) return;

        if (e.deltaY > 0) {
            // Scrolled down -> Next month
            if (currentMonthIndex < months.length - 1) {
                currentMonthIndex++;
                triggerMonthChange();
            }
        } else if (e.deltaY < 0) {
            // Scrolled up -> Previous month
            if (currentMonthIndex > 0) {
                currentMonthIndex--;
                triggerMonthChange();
            }
        }
    }, { passive: true });

    // Implement touch swipe for mobile/trackpad responsiveness
    let touchStartY = 0;
    window.addEventListener('touchstart', (e) => {
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
        if (isScrolling) return;
        let touchEndY = e.changedTouches[0].screenY;

        if (touchStartY - touchEndY > 50) {
            // Swipe up (scroll down) -> Next
            if (currentMonthIndex < months.length - 1) {
                currentMonthIndex++;
                triggerMonthChange();
            }
        } else if (touchEndY - touchStartY > 50) {
            // Swipe down (scroll up) -> Previous
            if (currentMonthIndex > 0) {
                currentMonthIndex--;
                triggerMonthChange();
            }
        }
    }, { passive: true });

    function triggerMonthChange() {
        isScrolling = true;
        months[currentMonthIndex].click();


        setTimeout(() => {
            isScrolling = false;
        }, 800);
    }

    // SPA Routing System
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');
            
            const targetId = link.getAttribute('data-target');
            
            pages.forEach(page => {
                if (page.id === targetId) {
                    page.classList.remove('hidden');
                    // Small delay to allow display block to apply before animating opacity
                    setTimeout(() => {
                        page.style.opacity = '1';
                        page.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    if (!page.classList.contains('hidden')) {
                        page.style.opacity = '0';
                        page.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            page.classList.add('hidden');
                        }, 300);
                    }
                }
            });
        });
    });
});
