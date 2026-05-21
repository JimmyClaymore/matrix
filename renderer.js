const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

// Set canvas to full screen
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Load configuration (passed from main process or use defaults)
let config = {
    custom_text: "",
    use_custom_only: false,
    font_size: 18,
    color: "#00FF00",
    background_color: "#000000",
    fps: 30,
    opacity: 0.05
};

// Try to get config from localStorage or use defaults
try {
    const savedConfig = localStorage.getItem('matrixConfig');
    if (savedConfig) {
        config = JSON.parse(savedConfig);
    }
} catch (e) {
    console.log('Using default config');
}

// Matrix characters - including katakana, numbers, and special characters
const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const nums = '0123456789';
const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// Combine all character sets
let alphabet = katakana + latin + nums;

// Add custom text if provided
if (config.custom_text && config.custom_text.trim() !== '') {
    // Add custom characters to the alphabet
    alphabet += config.custom_text;
    
    // If use_custom_only is true, only use custom text
    if (config.use_custom_only) {
        alphabet = config.custom_text;
    }
}

// Convert alphabet to array for random selection
alphabet = alphabet.split('');

// Column settings
const fontSize = config.font_size;
const columns = canvas.width / fontSize;

// Array to track the y position of each column
const drops = [];
for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -100; // Start at random positions above screen
}

// Draw function
function draw() {
    // Semi-transparent black background to create fade effect
    ctx.fillStyle = config.background_color + Math.floor(config.opacity * 255).toString(16).padStart(2, '0');
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Set text color and font
    ctx.fillStyle = config.color;
    ctx.font = fontSize + 'px monospace';

    // Loop through each column
    for (let i = 0; i < drops.length; i++) {
        // Select a random character
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];

        // Draw the character
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop to top randomly after it has crossed the screen
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        // Move the drop down
        drops[i]++;
    }
}

// Animation loop with configurable FPS
let lastTime = 0;
const frameInterval = 1000 / config.fps;

function animate(currentTime) {
    requestAnimationFrame(animate);

    const deltaTime = currentTime - lastTime;

    if (deltaTime >= frameInterval) {
        draw();
        lastTime = currentTime - (deltaTime % frameInterval);
    }
}

// Handle window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Recalculate columns
    const newColumns = canvas.width / fontSize;
    
    // Adjust drops array
    if (newColumns > drops.length) {
        // Add new columns
        for (let i = drops.length; i < newColumns; i++) {
            drops[i] = Math.random() * -100;
        }
    }
});

// Start animation
requestAnimationFrame(animate);

// Exit on any key press or mouse movement
document.addEventListener('keydown', () => {
    // Signal to main process to close
    if (typeof require !== 'undefined') {
        const { ipcRenderer } = require('electron');
        ipcRenderer.send('close-screensaver');
    }
});

document.addEventListener('mousemove', () => {
    if (typeof require !== 'undefined') {
        const { ipcRenderer } = require('electron');
        ipcRenderer.send('close-screensaver');
    }
});
