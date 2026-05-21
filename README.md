# Matrix Rain Screensaver

A cross-platform Matrix-style rain screensaver for Windows and Linux, built with Electron.

## Features

- 🌧️ Classic Matrix rain effect with falling characters
- 🎨 Customizable colors (text and background)
- ✏️ Support for custom text/characters
- ⚙️ Configurable font size, FPS, and opacity
- 💻 Works on Windows and Linux
- 🚀 Easy to build and install

## Configuration

Edit `config.json` to customize your screensaver:

```json
{
  "custom_text": "",           // Your custom text to display
  "use_custom_only": false,    // Use only custom text (true) or mix with Matrix chars (false)
  "font_size": 18,            // Font size in pixels
  "color": "#00FF00",         // Text color (hex)
  "background_color": "#000000", // Background color (hex)
  "fps": 30,                  // Frames per second
  "opacity": 0.05             // Trail opacity (0.0 - 1.0)
}
```

### Configuration Options

- **custom_text**: Add your own characters or text that will appear in the rain
- **use_custom_only**: If true, only your custom text will be used; if false, it's mixed with traditional Matrix characters
- **font_size**: Size of the falling characters
- **color**: Color of the falling text (classic Matrix green is #00FF00)
- **background_color**: Background color (classic is black #000000)
- **fps**: Animation speed (higher = smoother but more CPU usage)
- **opacity**: Controls the fade trail effect (lower = longer trails)

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)

### Setup

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running in Development Mode

```bash
npm start
```

The screensaver will run in fullscreen mode. Move your mouse or press any key to exit.

## Building for Production

### Build for Windows

```bash
npm run build:win
```

This will create an installer in the `dist` folder.

### Build for Linux

```bash
npm run build:linux
```

This will create AppImage and .deb packages in the `dist` folder.

### Build for Both Platforms

```bash
npm run build:all
```

## Usage

### Windows
- After building, run the installer from the `dist` folder
- The screensaver will launch in fullscreen mode
- Move mouse or press any key to exit

### Linux
- After building, you can run the AppImage directly or install the .deb package
- Launch the application from your applications menu or terminal
- Move mouse or press any key to exit

## Customization Examples

### Example 1: Binary Code Rain
```json
{
  "custom_text": "01",
  "use_custom_only": true,
  "font_size": 20,
  "color": "#00FF00",
  "background_color": "#000000",
  "fps": 30,
  "opacity": 0.05
}
```

### Example 2: Custom Message
```json
{
  "custom_text": "HELLO WORLD",
  "use_custom_only": false,
  "font_size": 16,
  "color": "#00FF00",
  "background_color": "#000000",
  "fps": 24,
  "opacity": 0.08
}
```

### Example 3: Blue Matrix
```json
{
  "custom_text": "",
  "use_custom_only": false,
  "font_size": 18,
  "color": "#00BFFF",
  "background_color": "#000000",
  "fps": 30,
  "opacity": 0.05
}
```

## Technical Details

This screensaver is built using:
- **Electron**: Cross-platform desktop application framework
- **HTML5 Canvas**: For rendering the animation
- **JavaScript**: For animation logic and configuration

The animation uses a column-based approach where each column has a "drop" that falls down the screen, leaving a trail of characters.

## Troubleshooting

### Issue: Screensaver doesn't start
- Make sure all dependencies are installed: `npm install`
- Check if Electron is properly installed

### Issue: Custom text not appearing
- Verify `config.json` is valid JSON
- Check that `custom_text` is not empty
- Try setting `use_custom_only` to `true` to see only your text

### Issue: Performance issues
- Lower the FPS value in config.json
- Reduce the font size
- Close other resource-intensive applications

## License

MIT License - feel free to modify and distribute!

## Contributing

Feel free to submit issues and enhancement requests!