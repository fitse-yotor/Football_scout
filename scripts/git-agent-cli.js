#!/usr/bin/env node

const { GitAgent } = require('../lib/git-agent.ts');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const repoPath = process.argv[2] || process.cwd();
const agent = new GitAgent(repoPath);

console.log('🤖 Football Scout Git Agent CLI');
console.log('================================');
console.log(`📁 Repository: ${repoPath}`);
console.log('');

function showMenu() {
  console.log('Available commands:');
  console.log('  start    - Start monitoring for commits');
  console.log('  stop     - Stop monitoring');
  console.log('  status   - Show agent status');
  console.log('  check    - Manually check for new commits');
  console.log('  help     - Show this menu');
  console.log('  exit     - Exit the CLI');
  console.log('');
}

function promptUser() {
  rl.question('git-agent> ', async (input) => {
    const command = input.trim().toLowerCase();
    
    switch (command) {
      case 'start':
        try {
          await agent.start();
          console.log('✅ Agent started successfully!');
        } catch (error) {
          console.error('❌ Failed to start agent:', error.message);
        }
        break;
        
      case 'stop':
        agent.stop();
        console.log('🛑 Agent stopped');
        break;
        
      case 'status':
        const status = agent.getStatus();
        console.log('📊 Agent Status:');
        console.log(`   Running: ${status.isRunning ? '✅ Yes' : '❌ No'}`);
        console.log(`   Last Commit: ${status.lastCommitHash || 'None'}`);
        console.log(`   Repository: ${status.repoPath}`);
        break;
        
      case 'check':
        try {
          if (!agent.getStatus().isRunning) {
            console.log('❌ Agent is not running. Start it first with "start" command.');
          } else {
            await agent.checkNow();
            console.log('🔍 Manual check completed');
          }
        } catch (error) {
          console.error('❌ Failed to check commits:', error.message);
        }
        break;
        
      case 'help':
        showMenu();
        break;
        
      case 'exit':
        console.log('👋 Goodbye!');
        agent.stop();
        rl.close();
        return;
        
      default:
        console.log('❓ Unknown command. Type "help" for available commands.');
    }
    
    console.log('');
    promptUser();
  });
}

// Show initial menu and start the CLI
showMenu();
promptUser();

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Goodbye!');
  agent.stop();
  rl.close();
  process.exit(0);
});
