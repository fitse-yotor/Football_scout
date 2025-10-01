#!/usr/bin/env node

const { GitAgent } = require('../lib/git-agent.ts');
const path = require('path');

// Get the repository path from command line argument or use current directory
const repoPath = process.argv[2] || process.cwd();

console.log('🚀 Starting Football Scout Git Agent...');
console.log(`📁 Monitoring repository: ${repoPath}`);

// Create and start the git agent
const agent = new GitAgent(repoPath);

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down Git Agent...');
  agent.stop();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Shutting down Git Agent...');
  agent.stop();
  process.exit(0);
});

// Start the agent
agent.start().catch((error) => {
  console.error('❌ Failed to start Git Agent:', error);
  process.exit(1);
});

// Keep the process alive
console.log('✅ Git Agent is running. Press Ctrl+C to stop.');
console.log('📝 The agent will respond to every commit with intelligent feedback!');
