const { app, BrowserWindow, screen } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;
let config = {};

// Load configuration
function loadConfig() {
    try {
        const configPath = path.join(__dirname, 'config.json');
        const configData = fs.readFileSync(configPath, 'utf8');
        config = JSON.parse(configData);
    } catch (error) {
        console.error('Error loading config:', error);
        config = {
            custom_text: "",
            use_custom_only: false,
            font_size: 18,
            color: "#00FF00",
            background_color: "#000000",
            fps: 30,
            opacity: 0.05
        };
    }
}

function createWindow() {
    const primaryDisplay = screen.getPrimaryDisplay();
    const { width, height } = primaryDisplay.workAreaSize;

    mainWindow = new BrowserWindow({
        width: width,
        height: height,
        x: 0,
        y: 0,
        fullscreen: true,
        frame: false,
        alwaysOnTop: true,
        resizable: false,
        movable: false,
        minimizable: false,
        maximizable: false,
        closable: true,
        show: false,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    mainWindow.loadFile('index.html');

    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
        mainWindow.setAlwaysOnTop(true, 'screen-saver');
    });

    // Exit on any mouse movement or key press
    mainWindow.on('mouse-move', () => {
        app.quit();
    });

    mainWindow.on('close', (e) => {
        e.preventDefault();
        mainWindow.removeAllListeners('close');
        app.quit();
    });
}

app.whenReady().then(() => {
    loadConfig();
    createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});
