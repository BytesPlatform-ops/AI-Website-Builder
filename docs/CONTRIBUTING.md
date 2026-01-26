# Contributing Guidelines

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/website-builder.git`
3. Install dependencies: `pnpm install`
4. Create a feature branch: `git checkout -b feature/my-feature`

## Development Workflow

### Running the project
```bash
pnpm dev  # Runs both frontend and backend
# or individually:
pnpm -F frontend dev
pnpm -F backend dev
```

### Code Quality
```bash
pnpm lint      # Run linter
pnpm build     # Build all packages
pnpm test      # Run tests
```

## Commit Guidelines

Use conventional commits:
```
feat: Add new feature
fix: Fix a bug
docs: Documentation updates
style: Code style changes
refactor: Code refactoring
test: Add/update tests
chore: Build/tooling changes
```

Example:
```
git commit -m "feat: Add AI content generation for headers"
```

## Pull Request Process

1. **Ensure tests pass**: `pnpm test`
2. **Update documentation** if needed
3. **Add descriptive PR title** following conventional commits
4. **Link related issues** (Fixes #123)
5. **Request code review** from maintainers
6. **Merge when approved** (squash commits if needed)

## Code Style

### TypeScript
- Use strict mode
- Avoid `any` type
- Export interfaces, not implementation details
- Use meaningful variable names

### React/Next.js
- Functional components only
- Use hooks for state management
- Keep components small and focused
- Use TypeScript for props

### Express/Node.js
- Use async/await, not callbacks
- Error handling in middleware
- Input validation before processing
- Clear separation of concerns

## File Organization

```
src/
├── controllers/  → HTTP request handling
├── services/     → Business logic
├── models/       → Data schemas
├── middleware/   → Express middleware
├── utils/        → Helper functions
└── config/       → Configuration files
```

## Testing

- Write unit tests for services
- Write integration tests for API routes
- Aim for 80%+ code coverage
- Use descriptive test names

```typescript
describe('UserService', () => {
  it('should create a new user with email and password', () => {
    // test implementation
  });
});
```

## Documentation

- Update README.md if adding features
- Add JSDoc comments for functions
- Update API.md for new endpoints
- Include examples for complex features

## Reporting Issues

Include:
- Description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, Node version, etc.)
- Screenshots/logs if applicable

## Questions?

Feel free to open a discussion or ask in our community forum.

---

Thank you for contributing! 🎉
