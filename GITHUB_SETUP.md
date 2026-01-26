# GitHub Setup Guide for Weather Dashboard

This guide will help you set up this project on GitHub and practice GitFlow branching strategies.

## Initial GitHub Setup

### 1. Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right and select "New repository"
3. Name your repository (e.g., `weather-dashboard-gitflow`)
4. Choose public or private
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### 2. Connect Your Local Repository to GitHub

```bash
# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/weather-dashboard-gitflow.git

# Push main branch
git push -u origin main

# Push develop branch
git push -u origin develop
```

## GitFlow Branch Structure

Your repository should have these main branches:

### Main Branches
- **main**: Production-ready code (protected)
- **develop**: Integration branch for features (protected)

### Supporting Branches
- **feature/**: New features (branch from develop)
- **release/**: Release preparation (branch from develop)
- **hotfix/**: Critical production fixes (branch from main)

## Setting Up Branch Protection Rules

### Protect main Branch

1. Go to your GitHub repository
2. Click "Settings" → "Branches"
3. Click "Add rule" under "Branch protection rules"
4. Branch name pattern: `main`
5. Enable these options:
   - ✅ Require a pull request before merging
   - ✅ Require approvals (set to 1 for solo practice)
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date before merging
6. Click "Create"

### Protect develop Branch

Repeat the above steps for `develop` branch.

## GitFlow Workflow Examples

### Example 1: Adding a New Feature

```bash
# Start from develop
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/weather-alerts

# Make your changes to add weather alerts
# ... edit files ...

# Commit your changes
git add .
git commit -m "Add weather alerts feature"

# Push to GitHub
git push origin feature/weather-alerts

# Create Pull Request on GitHub:
# - Go to your repository on GitHub
# - Click "Pull requests" → "New pull request"
# - Base: develop ← Compare: feature/weather-alerts
# - Create pull request and merge

# After merge, clean up
git checkout develop
git pull origin develop
git branch -d feature/weather-alerts
```

### Example 2: Creating a Release

```bash
# Start from develop
git checkout develop
git pull origin develop

# Create release branch
git checkout -b release/v1.0.0

# Update version numbers in:
# - WeatherApp.Api/WeatherApp.Api.csproj
# - weather-app-ui/package.json

# Commit version updates
git commit -am "Bump version to 1.0.0"

# Push release branch
git push origin release/v1.0.0

# Create PR to main
# - Base: main ← Compare: release/v1.0.0
# - Merge when ready

# After merging to main, tag the release
git checkout main
git pull origin main
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# Merge back to develop
git checkout develop
git merge main
git push origin develop

# Clean up
git branch -d release/v1.0.0
```

### Example 3: Hotfix for Production Issue

```bash
# Start from main
git checkout main
git pull origin main

# Create hotfix branch
git checkout -b hotfix/fix-api-crash

# Fix the critical bug
# ... edit files ...

# Commit the fix
git commit -am "Fix API crash when invalid city name provided"

# Push hotfix
git push origin hotfix/fix-api-crash

# Create PR to main
# - Base: main ← Compare: hotfix/fix-api-crash
# - Merge immediately

# Tag the hotfix
git checkout main
git pull origin main
git tag -a v1.0.1 -m "Hotfix: Fix API crash"
git push origin v1.0.1

# Merge to develop
git checkout develop
git merge main
git push origin develop

# Clean up
git branch -d hotfix/fix-api-crash
```

## Feature Ideas for Practice

Here are some features you can add to practice GitFlow:

### Easy Features
1. **feature/add-more-cities**: Add more cities to the sample data
2. **feature/fahrenheit-celsius-toggle**: Add temperature unit conversion
3. **feature/dark-light-theme**: Add theme switcher
4. **feature/refresh-button**: Add manual refresh button

### Medium Features
1. **feature/weather-search**: Add city search functionality
2. **feature/favorites**: Allow users to save favorite cities
3. **feature/weather-charts**: Add visual charts for temperature trends
4. **feature/export-data**: Export weather data as JSON/CSV

### Advanced Features
1. **feature/weather-comparison**: Compare weather across multiple cities
2. **feature/weather-notifications**: Add notification system
3. **feature/historical-data**: Add mock historical weather data
4. **feature/weather-animations**: Add animated weather icons

## GitHub Actions (Optional)

You can set up CI/CD with GitHub Actions:

### Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  backend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Setup .NET
      uses: actions/setup-dotnet@v3
      with:
        dotnet-version: 8.0.x
    - name: Restore dependencies
      run: dotnet restore WeatherApp.Api/WeatherApp.Api.csproj
    - name: Build
      run: dotnet build WeatherApp.Api/WeatherApp.Api.csproj --no-restore
    
  frontend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: 18
    - name: Install dependencies
      run: cd weather-app-ui && npm ci
    - name: Build
      run: cd weather-app-ui && npm run build
```

## Best Practices

### Commit Messages
Follow conventional commits:
- `feat: add weather alerts feature`
- `fix: correct temperature calculation`
- `docs: update README with setup instructions`
- `style: improve dashboard layout`
- `refactor: reorganize weather service`
- `test: add unit tests for weather service`

### Pull Request Guidelines
1. Use descriptive PR titles
2. Include a detailed description
3. Reference related issues
4. Add screenshots for UI changes
5. Request reviews from team members
6. Ensure all checks pass

### Branch Naming
- `feature/short-description`
- `hotfix/bug-description`
- `release/v1.0.0`

## Troubleshooting

### Merge Conflicts
```bash
# Update your branch with latest develop
git checkout feature/your-feature
git fetch origin
git merge origin/develop

# Resolve conflicts in your editor
# After resolving:
git add .
git commit -m "Resolve merge conflicts"
git push origin feature/your-feature
```

### Syncing Forked Repository
```bash
# Add upstream remote (original repository)
git remote add upstream https://github.com/ORIGINAL_OWNER/weather-dashboard-gitflow.git

# Fetch upstream changes
git fetch upstream

# Merge upstream changes to develop
git checkout develop
git merge upstream/develop
git push origin develop
```

## Resources

- [Git Flow Cheat Sheet](https://danielkummer.github.io/git-flow-cheatsheet/)
- [GitHub Flow Guide](https://guides.github.com/introduction/flow/)
- [Semantic Versioning](https://semver.org/)
- [Conventional Commits](https://www.conventionalcommits.org/)

## Practice Exercises

1. **Exercise 1**: Create a feature branch, make a change, and create a PR
2. **Exercise 2**: Create a release branch and tag a version
3. **Exercise 3**: Simulate a production bug and create a hotfix
4. **Exercise 4**: Practice resolving merge conflicts
5. **Exercise 5**: Set up branch protection rules on GitHub

Happy coding and practicing GitFlow! 🚀
