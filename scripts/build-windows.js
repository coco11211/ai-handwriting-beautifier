#!/usr/bin/env node

/**
 * Windows Build Script
 *
 * This script handles the complete Windows build process:
 * 1. Clean previous builds
 * 2. Compile TypeScript
 * 3. Bundle renderer
 * 4. Create Windows installers
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting Windows 11 build process...\n');

// Step 1: Clean
console.log('📦 Step 1: Cleaning previous builds...');
const distDir = path.join(__dirname, '../dist');
const releaseDir = path.join(__dirname, '../release');

if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
  console.log('   ✓ Cleaned dist/ directory');
}

if (fs.existsSync(releaseDir)) {
  fs.rmSync(releaseDir, { recursive: true, force: true });
  console.log('   ✓ Cleaned release/ directory');
}

console.log('');

// Step 2: Build main process
console.log('🔨 Step 2: Compiling main process...');
try {
  execSync('npm run build:main', { stdio: 'inherit' });
  console.log('   ✓ Main process compiled');
} catch (error) {
  console.error('   ✗ Main process compilation failed');
  process.exit(1);
}

console.log('');

// Step 3: Build renderer
console.log('🎨 Step 3: Building renderer...');
try {
  execSync('npm run build:renderer', { stdio: 'inherit' });
  console.log('   ✓ Renderer built');
} catch (error) {
  console.error('   ✗ Renderer build failed');
  process.exit(1);
}

console.log('');

// Step 4: Create Windows packages
console.log('📦 Step 4: Creating Windows installers...');
console.log('   This may take several minutes...\n');

try {
  execSync('npm run dist:win', { stdio: 'inherit' });
  console.log('\n   ✓ Windows packages created');
} catch (error) {
  console.error('\n   ✗ Package creation failed');
  process.exit(1);
}

console.log('');
console.log('✅ Build complete!');
console.log('');
console.log('📁 Output location: release/');
console.log('');

// List created files
if (fs.existsSync(releaseDir)) {
  const files = fs.readdirSync(releaseDir);
  console.log('Created files:');
  files.forEach(file => {
    const stats = fs.statSync(path.join(releaseDir, file));
    const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);
    console.log(`  • ${file} (${sizeMB} MB)`);
  });
}

console.log('');
console.log('🎉 Ready for distribution!');
