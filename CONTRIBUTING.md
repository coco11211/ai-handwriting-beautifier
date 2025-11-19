# Contributing to AI Handwriting Beautifier

Thank you for your interest in contributing to AI Handwriting Beautifier! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for everyone.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/yourusername/ai-handwriting-beautifier/issues)
2. If not, create a new issue with:
   - Clear, descriptive title
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - System information (Windows version, app version)

### Suggesting Features

1. Check existing [Issues](https://github.com/yourusername/ai-handwriting-beautifier/issues) and [Discussions](https://github.com/yourusername/ai-handwriting-beautifier/discussions)
2. Create a new discussion or issue explaining:
   - The problem it solves
   - How it should work
   - Why it's useful

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the code style guidelines below
   - Write clear, descriptive commit messages
   - Add tests if applicable
   - Update documentation

4. **Test your changes**
   ```bash
   npm run build
   npm run dist:dir
   ```

5. **Commit your changes**
   ```bash
   git commit -m "feat: add amazing feature"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Provide a clear description
   - Reference any related issues
   - Explain what testing you've done

## Development Setup

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher
- Git
- Windows 11 (for testing)

### Setup

```bash
# Clone your fork
git clone https://github.com/your-username/ai-handwriting-beautifier.git
cd ai-handwriting-beautifier

# Add upstream remote
git remote add upstream https://github.com/original/ai-handwriting-beautifier.git

# Install dependencies
npm install

# Start development server
npm run dev
```

## Code Style Guidelines

### TypeScript

- Use TypeScript strict mode
- Prefer interfaces over types for object shapes
- Use explicit return types for functions
- Avoid `any` - use `unknown` if type is truly unknown

```typescript
// Good
interface UserData {
  name: string;
  age: number;
}

function processUser(user: UserData): boolean {
  return user.age >= 18;
}

// Avoid
function processUser(user: any) {
  return user.age >= 18;
}
```

### React

- Use functional components with hooks
- Use descriptive component and variable names
- Keep components focused and single-purpose
- Extract complex logic into custom hooks

```typescript
// Good
const HandwritingCanvas: React.FC<HandwritingCanvasProps> = ({ onChange }) => {
  const [isDrawing, setIsDrawing] = useState(false);
  // ... component logic
};

// Avoid
const Canvas = (props: any) => {
  // ... mixed concerns
};
```

### File Organization

- One component per file
- Use PascalCase for component files
- Use camelCase for utility files
- Keep related files together

```
src/renderer/
├── components/
│   ├── HandwritingCanvas.tsx    # Component
│   └── Toolbar.tsx              # Component
├── utils/
│   ├── imageProcessor.ts        # Utility
│   └── helpers.ts               # Utility
└── styles/
    ├── App.css                  # Styles
    └── HandwritingCanvas.css    # Styles
```

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

```bash
# Examples
git commit -m "feat: add batch processing support"
git commit -m "fix: resolve canvas rendering issue on HiDPI displays"
git commit -m "docs: update installation instructions"
```

## Testing

### Before Submitting

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Test in development mode**
   ```bash
   npm run dev
   ```

3. **Create and test distribution**
   ```bash
   npm run dist:dir
   # Test the app in release/win-unpacked/
   ```

4. **Check for TypeScript errors**
   ```bash
   npx tsc --noEmit
   ```

5. **Run linter**
   ```bash
   npx eslint src/
   ```

### Testing Checklist

- [ ] App launches successfully
- [ ] Drawing on canvas works
- [ ] Image import works
- [ ] Beautification processes correctly
- [ ] Export/save works
- [ ] UI looks correct in light and dark themes
- [ ] No console errors
- [ ] Tested on Windows 11

## Documentation

When adding features, update:

- `README.md` - For user-facing features
- Code comments - For complex logic
- TypeScript types - Keep them accurate
- This file - For development processes

## Questions?

- Open a [Discussion](https://github.com/yourusername/ai-handwriting-beautifier/discussions)
- Ask in pull request comments
- Check existing issues and discussions

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🎉
