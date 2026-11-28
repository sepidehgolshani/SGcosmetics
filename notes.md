# Upload a VS Code Project to GitHub

## Step 1: Install Git

https://git-scm.com/download/win

## Step 2: Configure Git

```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

## Step 3: Initialize Git Repository

```bash
git init
```

## Step 4: Add Project Files

```bash
git add .
```

## Step 5: Create the First Commit

```bash
git commit -m "Initial commit"
```

## Step 6: Create a GitHub Repository

https://github.com/new

- Repository name: YourProjectName
- Visibility: Public
- Add README: Off
- Add .gitignore: No
- Add license: No
- Click Create repository

## Step 7: Connect Local Repository to GitHub

```bash
git remote add origin https://github.com/username/YourProjectName.git
```

## Step 8: Rename the Branch to Main

```bash
git branch -M main
```

## Step 9: Push the Project to GitHub

```bash
git push -u origin main
```

## Step 10: Open the GitHub Repository

https://github.com/username/YourProjectName



# Update an Existing GitHub Project

## Step 1: Add Changes

```bash
git add .
```

## Step 2: Commit Changes

```bash
git commit -m "Update project"
```

## Step 3: Push Changes to GitHub

```bash
git push
```
