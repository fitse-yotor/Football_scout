#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

console.log('🔧 Setting up Git Hooks for Football Scout Git Agent...');

async function setupGitHooks() {
  try {
    // Check if we're in a git repository
    try {
      await execAsync('git rev-parse --git-dir');
    } catch (error) {
      console.error('❌ Not in a git repository. Please initialize git first:');
      console.error('   git init');
      process.exit(1);
    }

    const hooksDir = path.join(process.cwd(), '.git', 'hooks');
    
    // Ensure hooks directory exists
    if (!fs.existsSync(hooksDir)) {
      fs.mkdirSync(hooksDir, { recursive: true });
    }

    // Create post-commit hook
    const postCommitHook = `#!/bin/bash

# Football Scout Git Agent - Post Commit Hook
# This hook runs after every commit and triggers the agent response

echo "🤖 Football Scout Git Agent - Analyzing your commit..."

# Get the latest commit hash
COMMIT_HASH=$(git rev-parse HEAD)

# Get commit message
COMMIT_MESSAGE=$(git log -1 --pretty=format:"%s")

# Get author
AUTHOR=$(git log -1 --pretty=format:"%an")

echo "📝 Commit: $COMMIT_HASH"
echo "👤 Author: $AUTHOR"
echo "💬 Message: $COMMIT_MESSAGE"

# Check if the git agent is running
if pgrep -f "git-agent" > /dev/null; then
    echo "✅ Git Agent is running - your commit will be analyzed!"
else
    echo "⚠️  Git Agent is not running. Start it with: npm run git-agent"
fi

# Log the commit for the agent to pick up
mkdir -p .git-agent
echo "$(date -Iseconds) | $COMMIT_HASH | $AUTHOR | $COMMIT_MESSAGE" >> .git-agent/commits.log

echo "🎯 Your commit has been logged for analysis!"
echo ""
`;

    const postCommitPath = path.join(hooksDir, 'post-commit');
    fs.writeFileSync(postCommitPath, postCommitHook);

    // Make the hook executable (Unix/Linux/Mac)
    if (process.platform !== 'win32') {
      await execAsync(`chmod +x "${postCommitPath}"`);
    } else {
      // Windows - use icacls
      try {
        await execAsync(`icacls "${postCommitPath}" /grant Everyone:F`);
      } catch (error) {
        console.log('⚠️  Could not set executable permissions on Windows. The hook should still work.');
      }
    }

    // Create pre-commit hook for additional checks
    const preCommitHook = `#!/bin/bash

# Football Scout Git Agent - Pre Commit Hook
# This hook runs before every commit

echo "🔍 Football Scout Git Agent - Pre-commit checks..."

# Check if there are any staged changes
if git diff --cached --quiet; then
    echo "❌ No staged changes found. Nothing to commit."
    exit 1
fi

# Check for large files
LARGE_FILES=$(git diff --cached --name-only | xargs ls -la 2>/dev/null | awk '$5 > 10485760 {print $9}')
if [ ! -z "$LARGE_FILES" ]; then
    echo "⚠️  Warning: Large files detected (>10MB):"
    echo "$LARGE_FILES"
    echo "Consider using Git LFS for large files."
fi

# Check for sensitive data patterns
SENSITIVE_PATTERNS=$(git diff --cached | grep -E "(password|secret|key|token)" | grep -v "mock" | grep -v "example" || true)
if [ ! -z "$SENSITIVE_PATTERNS" ]; then
    echo "⚠️  Warning: Potential sensitive data detected:"
    echo "$SENSITIVE_PATTERNS"
    echo "Please review before committing."
fi

echo "✅ Pre-commit checks passed!"
`;

    const preCommitPath = path.join(hooksDir, 'pre-commit');
    fs.writeFileSync(preCommitPath, preCommitHook);

    // Make the pre-commit hook executable
    if (process.platform !== 'win32') {
      await execAsync(`chmod +x "${preCommitPath}"`);
    } else {
      try {
        await execAsync(`icacls "${preCommitPath}" /grant Everyone:F`);
      } catch (error) {
        console.log('⚠️  Could not set executable permissions on Windows. The hook should still work.');
      }
    }

    // Create .git-agent directory
    const gitAgentDir = path.join(process.cwd(), '.git-agent');
    if (!fs.existsSync(gitAgentDir)) {
      fs.mkdirSync(gitAgentDir, { recursive: true });
    }

    // Create .gitignore entry for .git-agent logs
    const gitignorePath = path.join(process.cwd(), '.gitignore');
    let gitignoreContent = '';
    
    if (fs.existsSync(gitignorePath)) {
      gitignoreContent = fs.readFileSync(gitignorePath, 'utf8');
    }

    if (!gitignoreContent.includes('.git-agent/')) {
      gitignoreContent += '\n# Git Agent logs\n.git-agent/\n';
      fs.writeFileSync(gitignorePath, gitignoreContent);
    }

    console.log('✅ Git hooks setup completed!');
    console.log('');
    console.log('📋 Installed hooks:');
    console.log('   • post-commit: Analyzes commits and logs them for the agent');
    console.log('   • pre-commit: Performs basic checks before commits');
    console.log('');
    console.log('🚀 Next steps:');
    console.log('   1. Start the Git Agent: npm run git-agent');
    console.log('   2. Make a commit to test the system');
    console.log('   3. Watch the agent respond to your changes!');
    console.log('');

  } catch (error) {
    console.error('❌ Error setting up git hooks:', error);
    process.exit(1);
  }
}

setupGitHooks();
