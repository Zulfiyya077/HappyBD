// Global variables
let userName = '';

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    setupCardClickEvents();
});

// Setup card click events
function setupCardClickEvents() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.addEventListener('click', function() {
            selectCard(index + 1);
        });
    });
}

// Event listeners setup
function setupEventListeners() {
    const nameInput = document.getElementById('nameInput');
    const continueBtn = document.getElementById('continueBtn');
    
    // Real-time input validation
    nameInput.addEventListener('input', function() {
        const value = this.value.trim();
        
        if (value.length > 0) {
            continueBtn.disabled = false;
            continueBtn.style.opacity = '1';
        } else {
            continueBtn.disabled = true;
            continueBtn.style.opacity = '0.6';
        }
    });
    
    // Enter key support
    nameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !continueBtn.disabled) {
            proceedToCards();
        }
    });
    
    // ESC key to close modal or restart
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.card.modal');
            if (openModal) {
                closeCardModal(openModal);
            } else {
                restart();
            }
        }
    });

    // Close modal when clicking backdrop
    document.addEventListener('click', function(e) {
        const backdrop = document.getElementById('modalBackdrop');
        if (e.target === backdrop) {
            const openModal = document.querySelector('.card.modal');
            if (openModal) {
                closeCardModal(openModal);
            }
        }
    });
}

// Screen navigation functions
function showNameInput() {
    hideAllScreens();
    document.getElementById('nameInputScreen').classList.add('active');
    
    // Focus on input after animation
    setTimeout(() => {
        document.getElementById('nameInput').focus();
    }, 300);
}

function proceedToCards() {
    const nameInput = document.getElementById('nameInput');
    userName = nameInput.value.trim();
    
    if (!userName) {
        nameInput.focus();
        return;
    }
    
    // Update display name in card selection screen
    document.getElementById('userNameDisplay').textContent = userName;
    
    hideAllScreens();
    document.getElementById('cardSelection').classList.add('active');
    
    // Setup card events after cards are visible
    setTimeout(() => {
        setupCardClickEvents();
    }, 100);
}

// Card modal system
function selectCard(cardNumber) {
    const selectedCard = document.querySelector(`.card:nth-child(${cardNumber})`);
    const backdrop = document.getElementById('modalBackdrop');
    
    if (selectedCard) {
        // If modal is already open, close it
        if (selectedCard.classList.contains('modal')) {
            closeCardModal(selectedCard);
            return;
        }
        
        // Close other open modals
        const allCards = document.querySelectorAll('.card');
        allCards.forEach(card => {
            if (card !== selectedCard) {
                closeCardModal(card);
            }
        });
        
        // Open selected card modal
        selectedCard.classList.add('modal');
        selectedCard.classList.add('flipped');
        backdrop.classList.add('active');
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
        
        // Start confetti after flip animation
        setTimeout(() => {
            startConfetti();
        }, 600);
    }
}

function closeCardModal(card) {
    const backdrop = document.getElementById('modalBackdrop');
    
    if (card) {
        card.classList.remove('modal');
        card.classList.remove('flipped');
    }
    
    backdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Clear confetti
    const confetti = document.getElementById('confetti');
    if (confetti) {
        confetti.innerHTML = '';
    }
}

// Utility functions
function hideAllScreens() {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
}

function restart() {
    // Clear confetti
    document.getElementById('confetti').innerHTML = '';
    
    // Close any open modals
    const openModal = document.querySelector('.card.modal');
    if (openModal) {
        closeCardModal(openModal);
    }
    
    // Reset input
    const nameInput = document.getElementById('nameInput');
    nameInput.value = '';
    document.getElementById('continueBtn').disabled = true;
    document.getElementById('continueBtn').style.opacity = '0.6';
    
    // Reset variables
    userName = '';
    
    // Show welcome screen
    hideAllScreens();
    document.getElementById('welcomeScreen').classList.add('active');
}

// Confetti system
function startConfetti() {
    const container = document.getElementById('confetti');
    const confettiTypes = [
        { emoji: '🎁', class: 'gift', count: 30 },
        { emoji: '💰', class: 'money', count: 25 },
        { emoji: '💵', class: 'dollar', count: 20 },
        { emoji: '🪙', class: 'coin', count: 20 },
        { emoji: '💎', class: 'diamond', count: 15 },
        { emoji: '👑', class: 'crown', count: 10 }
    ];
    
    // Clear existing confetti
    container.innerHTML = '';
    
    // Create confetti with minimal delays
    confettiTypes.forEach((type, typeIndex) => {
        for (let i = 0; i < type.count; i++) {
            setTimeout(() => {
                createConfetti(container, type);
            }, typeIndex * 50 + i * 15);
        }
    });
    
    // Clean up after 4 seconds
    setTimeout(() => {
        container.innerHTML = '';
    }, 4000);
}

function createConfetti(container, type) {
    const piece = document.createElement('div');
    piece.className = `confetti-item ${type.class}`;
    piece.textContent = type.emoji;
    
    // Random position
    piece.style.left = Math.random() * 100 + '%';
    
    // Animation delay
    piece.style.animationDelay = Math.random() * 0.3 + 's';
    
    // Animation duration
    const baseDuration = type.class === 'coin' ? 3 : 2.5;
    piece.style.animationDuration = (baseDuration + Math.random() * 1.5) + 's';
    
    // Opacity
    piece.style.opacity = 0.8 + Math.random() * 0.2;
    
    // Z-index (below cards)
    piece.style.zIndex = 50 + Math.floor(Math.random() * 15);
    
    // Special effects for money items
    if (type.class === 'dollar' || type.class === 'coin') {
        piece.style.textShadow = '0 0 10px rgba(255, 215, 0, 0.8), 0 0 15px rgba(46, 213, 115, 0.5)';
    } else if (type.class === 'diamond') {
        piece.style.textShadow = '0 0 15px rgba(116, 185, 255, 0.8)';
    } else if (type.class === 'crown') {
        piece.style.textShadow = '0 0 12px rgba(253, 203, 110, 0.7)';
    }
    
    container.appendChild(piece);
}

// Global variables-ə əlavə:
let isMusicPlaying = false;

// DOMContentLoaded-ə əlavə:
setupMusic();

// proceedToCards() funksiyasına əlavə (setTimeout içində):
startBackgroundMusic(); // Mahnını başlat

// Yeni funksiyalar:
// Music System
function setupMusic() {
    const audio = document.getElementById('backgroundMusic');
    const musicControl = document.getElementById('musicControl');
    
    // Set volume (0.0 to 1.0)
    audio.volume = 0.3;
    
    // Try to autoplay when cards screen opens
    audio.addEventListener('canplay', function() {
        console.log('Music ready to play');
    });
    
    audio.addEventListener('ended', function() {
        // Music ended, restart
        audio.currentTime = 0;
        audio.play();
    });
}

function toggleMusic() {
    const audio = document.getElementById('backgroundMusic');
    const musicControl = document.getElementById('musicControl');
    
    if (isMusicPlaying) {
        // Stop music
        audio.pause();
        musicControl.textContent = '🎵';
        musicControl.classList.remove('playing');
        isMusicPlaying = false;
    } else {
        // Start music
        audio.play().then(() => {
            musicControl.textContent = '🔇';
            musicControl.classList.add('playing');
            isMusicPlaying = true;
        }).catch(error => {
            console.log('Music autoplay blocked:', error);
            alert('Mahnını başlatmaq üçün yenidən cəhd edin!');
        });
    }
}

function startBackgroundMusic() {
    // Cards screen açıldığında mahnını başlat
    if (!isMusicPlaying) {
        const audio = document.getElementById('backgroundMusic');
        audio.play().then(() => {
            const musicControl = document.getElementById('musicControl');
            musicControl.textContent = '🔇';
            musicControl.classList.add('playing');
            isMusicPlaying = true;
        }).catch(error => {
            console.log('Autoplay blocked, user interaction needed');
        });
    }
}