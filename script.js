let currentSection = 0;
const sections = ['landing', 'section1', 'section2', 'section3', 'section4', 'section5'];

// Auto-play music when page loads
document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('bgMusic');
    if (music) {
        music.play().catch(e => {
            console.log('Audio playback failed:', e);
            // Some browsers require user interaction before playing audio
            // Try to play on first click anywhere
            document.body.addEventListener('click', () => {
                music.play();
            }, { once: true });
        });
    }
});

// Section Navigation
function nextSection() {
    if (currentSection < sections.length - 1) {
        // Hide current section
        document.getElementById(sections[currentSection]).classList.remove('active');
        
        // Show next section
        currentSection++;
        setTimeout(() => {
            document.getElementById(sections[currentSection]).classList.add('active');
        }, 300);
    }
}

function restart() {
    // Hide current section
    document.getElementById(sections[currentSection]).classList.remove('active');
    
    // Reset to landing
    currentSection = 0;
    setTimeout(() => {
        document.getElementById(sections[currentSection]).classList.add('active');
    }, 300);
}

// Smooth scroll behavior
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth scrolling
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', (e) => {
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 150);
        });
    });
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === 'ArrowRight') {
        if (currentSection < sections.length - 1) {
            nextSection();
        }
    } else if (e.key === 'ArrowLeft') {
        if (currentSection > 0) {
            document.getElementById(sections[currentSection]).classList.remove('active');
            currentSection--;
            setTimeout(() => {
                document.getElementById(sections[currentSection]).classList.add('active');
            }, 300);
        }
    }
});

// Cake Cutting Animation
let cakeCut = false;

function cutCake() {
    console.log('Cut cake function called');
    
    if (cakeCut) {
        console.log('Cake already cut');
        return;
    }
    
    const knife = document.getElementById('knife');
    const slice1 = document.getElementById('slice1');
    const slice2 = document.getElementById('slice2');
    const cake = document.getElementById('cake');
    const celebrationText = document.getElementById('celebrationText');
    const cutBtn = document.getElementById('cutBtn');
    const continueBtn = document.getElementById('continueBtn');
    
    console.log('Elements:', { knife, slice1, slice2, cake, celebrationText, cutBtn, continueBtn });
    
    if (!knife || !slice1 || !slice2 || !cake || !celebrationText || !cutBtn || !continueBtn) {
        console.error('Some elements are missing!');
        return;
    }
    
    cakeCut = true;
    console.log('Starting cake cutting animation');
    
    // Hide cut button with transition
    cutBtn.style.transition = 'all 0.3s ease';
    cutBtn.style.opacity = '0';
    cutBtn.style.transform = 'scale(0.8)';
    setTimeout(() => {
        cutBtn.style.display = 'none';
    }, 300);
    
    // Start knife animation
    knife.classList.add('cutting');
    console.log('Knife animation started');
    
    // Start cake cut animation
    cake.classList.add('cut');
    console.log('Cake cut animation started');
    
    // Show slices
    setTimeout(() => {
        slice1.classList.add('slide-out');
        slice2.classList.add('slide-out');
        console.log('Slices animation started');
    }, 1800);
    
    // Show celebration text
    setTimeout(() => {
        celebrationText.classList.add('show');
        console.log('Celebration text shown');
    }, 2500);
    
    // Show continue button
    setTimeout(() => {
        continueBtn.style.display = 'block';
        console.log('Continue button shown');
    }, 3500);
    
    // Start flower rain
    console.log('Starting flower rain');
    startFlowerRain();
    
    // Play celebration effect
    console.log('Starting celebration effect');
    playCelebrationEffect();
}

// Flower Rain Effect
function startFlowerRain() {
    const flowerRain = document.getElementById('flowerRain');
    const flowers = ['🌸', '🌺', '🌼', '🌷', '🌹', '💐', '🏵️', '🌻'];
    const flowerCount = 50;
    
    for (let i = 0; i < flowerCount; i++) {
        setTimeout(() => {
            createFlower(flowerRain, flowers);
        }, i * 100);
    }
    
    // Continue flower rain for a while
    const interval = setInterval(() => {
        createFlower(flowerRain, flowers);
    }, 200);
    
    // Stop after 8 seconds
    setTimeout(() => {
        clearInterval(interval);
    }, 8000);
}

function createFlower(container, flowers) {
    const flower = document.createElement('div');
    flower.className = 'flower';
    flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    
    // Random horizontal position
    flower.style.left = Math.random() * 100 + '%';
    
    // Random animation duration
    const duration = 3 + Math.random() * 3;
    flower.style.animationDuration = duration + 's';
    
    // Random size
    const size = 1 + Math.random() * 1.5;
    flower.style.fontSize = size + 'rem';
    
    // Random delay
    flower.style.animationDelay = Math.random() * 0.5 + 's';
    
    container.appendChild(flower);
    
    // Remove after animation
    setTimeout(() => {
        flower.remove();
    }, (duration + 0.5) * 1000);
}

// Celebration effect with sparkles
function playCelebrationEffect() {
    const colors = ['#ff6b9d', '#ffd700', '#ff9a9e', '#fed6e3', '#ffecd2', '#a8edea'];
    const sparkleCount = 40;
    
    for (let i = 0; i < sparkleCount; i++) {
        setTimeout(() => {
            createSparkle(colors);
        }, i * 50);
    }
}

function createSparkle(colors) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.width = '12px';
    sparkle.style.height = '12px';
    sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    sparkle.style.left = '50%';
    sparkle.style.top = '45%';
    sparkle.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9998';
    sparkle.style.boxShadow = '0 0 10px currentColor';
    
    document.body.appendChild(sparkle);
    
    const angle = (Math.random() * 360) * Math.PI / 180;
    const velocity = 120 + Math.random() * 120;
    const xVel = Math.cos(angle) * velocity;
    const yVel = Math.sin(angle) * velocity;
    
    animateSparkle(sparkle, xVel, yVel);
}

function animateSparkle(element, xVel, yVel) {
    let x = 0;
    let y = 0;
    let opacity = 1;
    let rotation = 0;
    
    const animate = () => {
        x += xVel * 0.02;
        y += yVel * 0.02;
        yVel += 6; // Gravity
        rotation += 10;
        opacity -= 0.012;
        
        element.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
        element.style.opacity = opacity;
        
        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            element.remove();
        }
    };
    
    animate();
}