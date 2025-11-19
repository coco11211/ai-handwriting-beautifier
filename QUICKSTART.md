# Quick Start Guide

Get AI Handwriting Beautifier up and running in minutes!

## For Developers

### Prerequisites
- Windows 11 (or Windows 10 1809+)
- Node.js 18+
- npm 9+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/ai-handwriting-beautifier.git
cd ai-handwriting-beautifier

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The app will launch automatically in development mode with hot reload enabled.

### Building for Production

```bash
# Build everything
npm run build

# Create Windows installers
npm run dist:win
```

Find your installers in the `release/` directory:
- `.exe` - NSIS installer
- `-portable.exe` - Portable version
- `.appx` - Microsoft Store package

## For End Users

### Installation Steps

1. **Download** the installer from the [Releases](releases) page
2. **Run** the `.exe` file
3. **Follow** the installation wizard
4. **Launch** from Start Menu

### First Time Use

1. **Open** the application
2. **Draw** on the canvas with your mouse, pen, or touch screen
3. **Click** "Beautify" to enhance your handwriting
4. **Save** the result

### Tips

- **Pen Support**: Use a stylus or Surface Pen for best results
- **Brush Size**: Adjust for different handwriting styles
- **Color**: Change ink color before drawing
- **Eraser**: Toggle eraser mode to make corrections
- **Import**: Load existing handwriting images via "Open Image"

## Keyboard Shortcuts

- `Ctrl + O` - Open image (coming soon)
- `Ctrl + S` - Save image (coming soon)
- `Ctrl + N` - New/Clear canvas (coming soon)
- `Ctrl + Z` - Undo (coming soon)

## Features at a Glance

✅ Draw handwriting
✅ Beautify with AI
✅ Import images
✅ Export results
✅ Multiple brush colors
✅ Adjustable brush size
✅ Eraser tool
✅ Dark/Light theme
✅ Auto-updates

## Troubleshooting

### App won't start
- Make sure you're on Windows 10 1809+ or Windows 11
- Try running as administrator
- Check Windows Defender isn't blocking the app

### Slow performance
- Close other applications
- Try smaller images (< 2048x2048)
- Update graphics drivers

### Can't save images
- Check folder permissions
- Ensure sufficient disk space

## Need Help?

- 📖 Read the full [README](README.md)
- 🐛 Report bugs on [GitHub Issues](issues)
- 💬 Ask questions in [Discussions](discussions)

## What's Next?

- Explore advanced features in the [Documentation](README.md)
- Learn to contribute in [CONTRIBUTING.md](CONTRIBUTING.md)
- Check the [Roadmap](README.md#roadmap) for upcoming features

---

**Enjoy beautifying your handwriting! ✨**
