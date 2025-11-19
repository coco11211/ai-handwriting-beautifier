# Build Documentation

Complete guide for building AI Handwriting Beautifier for Windows 11.

## Build Requirements

### Software
- **Node.js**: 18.x or higher
- **npm**: 9.x or higher
- **Git**: Latest version
- **Windows SDK**: For APPX builds (optional)

### System
- **OS**: Windows 11 (or Windows 10 with WSL for cross-platform development)
- **RAM**: 8GB minimum (16GB recommended for building)
- **Disk**: 2GB free space for build artifacts

## Build Process

### 1. Development Build

For development with hot reload:

```bash
npm run dev
```

This starts:
- Webpack dev server on port 3000
- Electron in development mode
- Hot module replacement (HMR)

### 2. Production Build

#### Step 1: Compile Application

```bash
npm run build
```

This executes:
1. `build:main` - Compiles TypeScript main process to `dist/main.js`
2. `build:renderer` - Bundles React app to `dist/renderer/`

#### Step 2: Create Distributables

```bash
npm run dist:win
```

Creates three distribution formats:
1. **NSIS Installer** - Traditional Windows installer
2. **Portable** - Single executable, no installation
3. **APPX** - Microsoft Store compatible package

### 3. Custom Build Script

For a complete automated build:

```bash
node scripts/build-windows.js
```

This script:
- Cleans previous builds
- Compiles all code
- Creates all distribution formats
- Reports build statistics

## Build Outputs

### Directory Structure

```
release/
├── AI Handwriting Beautifier Setup 1.0.0.exe    # NSIS installer
├── AI Handwriting Beautifier 1.0.0 portable.exe # Portable
├── AI Handwriting Beautifier 1.0.0.appx         # MSIX package
├── latest.yml                                    # Auto-update metadata
└── win-unpacked/                                 # Unpacked application
```

### File Sizes (Approximate)

- **NSIS Installer**: ~80-100 MB
- **Portable**: ~90-110 MB
- **APPX**: ~85-105 MB
- **Unpacked**: ~200-250 MB

## Build Configuration

### electron-builder

Configuration in `package.json` under `build` section:

```json
{
  "build": {
    "appId": "com.aihandwriting.beautifier",
    "productName": "AI Handwriting Beautifier",
    "win": {
      "target": ["nsis", "portable", "appx"],
      "icon": "build/icon.ico"
    }
  }
}
```

### Webpack

Renderer configuration in `webpack.renderer.config.js`:
- Entry: `src/renderer/index.tsx`
- Output: `dist/renderer/renderer.js`
- Mode: Production (minified) or Development

### TypeScript

Two configurations:
- `tsconfig.json` - Renderer process
- `tsconfig.main.json` - Main and preload processes

## Build Optimization

### Size Optimization

1. **Tree Shaking**: Webpack removes unused code
2. **Minification**: UglifyJS compresses JavaScript
3. **Asset Optimization**: Images and assets are compressed

### Performance Optimization

1. **Code Splitting**: Separate vendor bundles (if needed)
2. **Lazy Loading**: Load components on demand (if needed)
3. **Asset Caching**: Browser caching for static assets

## Code Signing

### Why Code Sign?

- Windows SmartScreen won't show warnings
- Users trust signed applications
- Required for Microsoft Store

### How to Sign

1. **Obtain Certificate**: Get from DigiCert, Sectigo, etc.

2. **Configure**: Update `package.json`

```json
{
  "build": {
    "win": {
      "certificateFile": "path/to/certificate.pfx",
      "certificatePassword": "your-password",
      "signingHashAlgorithms": ["sha256"],
      "signDlls": true
    }
  }
}
```

3. **Build**: Run normal build process
   ```bash
   npm run dist:win
   ```

### Certificate Management

**Secure Storage**:
- Never commit certificates to git
- Use environment variables for passwords
- Store certificates in secure location

```bash
# Example with environment variable
export CSC_LINK=/path/to/cert.pfx
export CSC_KEY_PASSWORD=your-password
npm run dist:win
```

## Microsoft Store Submission

### Prepare APPX

1. Build APPX package:
   ```bash
   npm run dist:win
   ```

2. Locate package:
   ```
   release/AI Handwriting Beautifier 1.0.0.appx
   ```

### Store Submission Steps

1. **Create App**: In [Partner Center](https://partner.microsoft.com/dashboard)
2. **Reserve Name**: "AI Handwriting Beautifier"
3. **Upload Package**: Upload the `.appx` file
4. **Add Metadata**:
   - Description
   - Screenshots
   - Privacy policy
   - Support info
5. **Submit**: For certification

### Store Requirements

- Valid APPX package
- Code signed certificate
- Privacy policy URL
- App screenshots
- Age rating
- Content compliance

## Continuous Integration

### GitHub Actions Example

```yaml
name: Build Windows

on:
  push:
    tags:
      - 'v*'

jobs:
  build:
    runs-on: windows-latest

    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'

    - name: Install dependencies
      run: npm install

    - name: Build
      run: npm run build

    - name: Create packages
      run: npm run dist:win
      env:
        CSC_LINK: ${{ secrets.CERTIFICATE }}
        CSC_KEY_PASSWORD: ${{ secrets.CERTIFICATE_PASSWORD }}

    - name: Upload artifacts
      uses: actions/upload-artifact@v3
      with:
        name: windows-installers
        path: release/*.exe
```

## Build Troubleshooting

### Common Issues

#### 1. Node Modules Error
```bash
# Solution: Clean install
rm -rf node_modules package-lock.json
npm install
```

#### 2. TypeScript Errors
```bash
# Solution: Check types
npx tsc --noEmit
```

#### 3. Webpack Build Fails
```bash
# Solution: Clear cache
rm -rf dist
npm run build
```

#### 4. electron-builder Fails
```bash
# Solution: Clean and rebuild
rm -rf release
npm run build
npm run dist:win
```

### Build Logs

Logs are stored in:
- **npm logs**: `~/.npm/_logs/`
- **electron-builder**: Console output

Enable verbose logging:
```bash
DEBUG=electron-builder npm run dist:win
```

## Performance Benchmarks

### Build Times (Approximate)

- **Development Start**: 10-15 seconds
- **Production Build**: 30-45 seconds
- **Full Distribution**: 2-4 minutes

### Optimization Tips

1. **Use SSD**: Faster disk I/O
2. **More RAM**: Reduce swapping
3. **Parallel Builds**: Use `--parallel` flag
4. **Cache**: Keep `node_modules` cached

## Advanced Configuration

### Custom Build Targets

Create custom configurations:

```json
{
  "scripts": {
    "dist:nsis": "electron-builder --win nsis",
    "dist:portable": "electron-builder --win portable",
    "dist:appx": "electron-builder --win appx"
  }
}
```

### Architecture-Specific Builds

```bash
# x64 only
electron-builder --win --x64

# ARM64 only
electron-builder --win --arm64

# Both
electron-builder --win --x64 --arm64
```

## Build Checklist

Before release:

- [ ] Update version in `package.json`
- [ ] Update `CHANGELOG.md`
- [ ] Run full test suite
- [ ] Build all distribution formats
- [ ] Test installers on clean Windows 11
- [ ] Verify auto-update configuration
- [ ] Code sign all executables
- [ ] Create GitHub release
- [ ] Update documentation

## Resources

- [electron-builder Documentation](https://www.electron.build/)
- [Webpack Documentation](https://webpack.js.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Windows App Certification](https://docs.microsoft.com/windows/apps/)

---

**Happy Building! 🛠️**
