import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';
import { GitAgentUtils, CommitAnalysis, GitStats } from './git-agent-utils';

const execAsync = promisify(exec);

export interface CommitInfo {
  hash: string;
  author: string;
  date: string;
  message: string;
  files: string[];
}

export interface AgentResponse {
  type: 'analysis' | 'suggestion' | 'warning' | 'celebration';
  message: string;
  timestamp: string;
  commitHash: string;
}

export class GitAgent {
  private repoPath: string;
  private lastCommitHash: string | null = null;
  private isRunning: boolean = false;
  private checkInterval: number = 30000; // 30 seconds
  private intervalId: NodeJS.Timeout | null = null;
  private utils: GitAgentUtils;

  constructor(repoPath: string = process.cwd()) {
    this.repoPath = repoPath;
    this.utils = new GitAgentUtils(repoPath);
  }

  /**
   * Start monitoring the git repository for new commits
   */
  async start(): Promise<void> {
    if (this.isRunning) {
      console.log('Git agent is already running');
      return;
    }

    console.log('Starting Git Agent...');
    
    // Initialize with current commit
    await this.initializeLastCommit();
    
    this.isRunning = true;
    
    // Start polling for new commits
    this.intervalId = setInterval(async () => {
      try {
        await this.checkForNewCommits();
      } catch (error) {
        console.error('Error checking for commits:', error);
      }
    }, this.checkInterval);

    console.log(`Git Agent started. Monitoring ${this.repoPath} every ${this.checkInterval/1000} seconds`);
  }

  /**
   * Stop monitoring the git repository
   */
  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
    console.log('Git Agent stopped');
  }

  /**
   * Initialize the last commit hash
   */
  private async initializeLastCommit(): Promise<void> {
    try {
      const { stdout } = await execAsync('git rev-parse HEAD', { cwd: this.repoPath });
      this.lastCommitHash = stdout.trim();
      console.log(`Initialized with commit: ${this.lastCommitHash}`);
    } catch (error) {
      console.error('Failed to initialize last commit:', error);
      this.lastCommitHash = null;
    }
  }

  /**
   * Check for new commits and respond if found
   */
  private async checkForNewCommits(): Promise<void> {
    try {
      const { stdout } = await execAsync('git rev-parse HEAD', { cwd: this.repoPath });
      const currentCommitHash = stdout.trim();

      if (this.lastCommitHash && currentCommitHash !== this.lastCommitHash) {
        console.log(`New commit detected: ${currentCommitHash}`);
        
        // Get commit information
        const commitInfo = await this.getCommitInfo(currentCommitHash);
        
        // Generate agent response
        const response = await this.generateResponse(commitInfo);
        
        // Log the response
        this.logResponse(response);
        
        // Update last commit hash
        this.lastCommitHash = currentCommitHash;
      }
    } catch (error) {
      console.error('Error checking for new commits:', error);
    }
  }

  /**
   * Get detailed information about a commit
   */
  private async getCommitInfo(commitHash: string): Promise<CommitInfo> {
    try {
      // Get commit details
      const { stdout: commitDetails } = await execAsync(
        `git show --pretty=format:"%H|%an|%ad|%s" --date=iso --name-only ${commitHash}`,
        { cwd: this.repoPath }
      );

      const lines = commitDetails.trim().split('\n');
      const [hash, author, date, message] = lines[0].split('|');
      const files = lines.slice(1).filter(line => line.trim() !== '');

      return {
        hash: hash.trim(),
        author: author.trim(),
        date: date.trim(),
        message: message.trim(),
        files: files.map(file => file.trim())
      };
    } catch (error) {
      console.error('Error getting commit info:', error);
      throw error;
    }
  }

  /**
   * Generate an intelligent response based on commit information
   */
  private async generateResponse(commitInfo: CommitInfo): Promise<AgentResponse> {
    const { message, files, author, hash } = commitInfo;
    
    try {
      // Get git statistics and analyze the commit
      const [gitStats, analysis] = await Promise.all([
        this.utils.getGitStats(),
        Promise.resolve(this.utils.analyzeCommit(message, files))
      ]);
      
      // Generate personalized response
      const personalizedMessage = this.utils.generatePersonalizedResponse(
        { message, files, author },
        analysis,
        gitStats
      );
      
      // Determine response type based on analysis
      let type: AgentResponse['type'] = 'analysis';
      if (analysis.risk === 'high') {
        type = 'warning';
      } else if (analysis.impact === 'high' && analysis.category === 'feature') {
        type = 'celebration';
      } else if (analysis.suggestions.length > 0) {
        type = 'suggestion';
      }
      
      return {
        type,
        message: personalizedMessage,
        timestamp: new Date().toISOString(),
        commitHash: hash
      };
    } catch (error) {
      console.error('Error generating response:', error);
      // Fallback to simple response
      return {
        type: 'analysis',
        message: `👍 Good work! Every commit brings us closer to empowering Ethiopian football talent on the global stage.`,
        timestamp: new Date().toISOString(),
        commitHash: hash
      };
    }
  }

  /**
   * Legacy analyze commit method - kept for backward compatibility
   * @deprecated Use GitAgentUtils.analyzeCommit instead
   */
  private analyzeCommit(message: string, files: string[]): { type: AgentResponse['type'], message: string } {
    const lowerMessage = message.toLowerCase();
    const lowerFiles = files.map(f => f.toLowerCase());

    // Check for different types of changes
    const hasPlayerData = lowerFiles.some(f => f.includes('player') || f.includes('mock-data'));
    const hasUIChanges = lowerFiles.some(f => f.includes('component') || f.includes('page') || f.includes('ui'));
    const hasAnalytics = lowerFiles.some(f => f.includes('analytics') || f.includes('chart') || f.includes('report'));
    const hasAuth = lowerFiles.some(f => f.includes('auth') || f.includes('login') || f.includes('register'));
    const hasDatabase = lowerFiles.some(f => f.includes('db') || f.includes('model') || f.includes('schema'));

    // Celebration responses
    if (lowerMessage.includes('feat') || lowerMessage.includes('add') || lowerMessage.includes('implement')) {
      if (hasPlayerData) {
        return {
          type: 'celebration',
          message: `🎉 Excellent work ${this.getAuthorName()}! Adding new player data will help scouts discover more Ethiopian talent. Keep up the great work!`
        };
      }
      if (hasAnalytics) {
        return {
          type: 'celebration',
          message: `📊 Fantastic! New analytics features will provide deeper insights into player performance. This is exactly what the platform needs!`
        };
      }
      if (hasUIChanges) {
        return {
          type: 'celebration',
          message: `🎨 Great UI improvements! Better user experience means more scouts and agents will use our platform. Well done!`
        };
      }
    }

    // Analysis responses
    if (lowerMessage.includes('fix') || lowerMessage.includes('bug') || lowerMessage.includes('resolve')) {
      return {
        type: 'analysis',
        message: `🔧 Good catch! Fixing bugs ensures our platform remains reliable for scouts and agents. Quality is key in football analytics.`
      };
    }

    if (lowerMessage.includes('update') || lowerMessage.includes('improve') || lowerMessage.includes('enhance')) {
      return {
        type: 'analysis',
        message: `⚡ Continuous improvement! Updates like this keep our platform competitive and help Ethiopian players reach global leagues.`
      };
    }

    // Suggestions
    if (hasAuth && !lowerMessage.includes('security')) {
      return {
        type: 'suggestion',
        message: `🔐 Security tip: Consider adding rate limiting and input validation to protect user data. Player information is sensitive!`
      };
    }

    if (hasPlayerData && !lowerMessage.includes('validation')) {
      return {
        type: 'suggestion',
        message: `📋 Suggestion: Add data validation for player stats to ensure accuracy. Reliable data builds trust with scouts and agents.`
      };
    }

    // Warnings
    if (lowerMessage.includes('delete') || lowerMessage.includes('remove')) {
      return {
        type: 'warning',
        message: `⚠️ Careful with deletions! Make sure you're not removing important player data or analytics that scouts might need.`
      };
    }

    if (files.length > 10) {
      return {
        type: 'warning',
        message: `📦 Large commit detected! Consider breaking this into smaller commits for better code review and easier rollbacks.`
      };
    }

    // Default positive response
    return {
      type: 'celebration',
      message: `👍 Nice work ${this.getAuthorName()}! Every commit brings us closer to empowering Ethiopian football talent on the global stage. Keep it up!`
    };
  }

  /**
   * Get a friendly name for the author
   */
  private getAuthorName(): string {
    // This could be enhanced to use actual git config or a mapping
    return 'developer';
  }

  /**
   * Log the agent response
   */
  private logResponse(response: AgentResponse): void {
    const emoji = this.getEmojiForType(response.type);
    const timestamp = new Date(response.timestamp).toLocaleString();
    
    console.log('\n' + '='.repeat(60));
    console.log(`${emoji} GIT AGENT RESPONSE - ${timestamp}`);
    console.log('='.repeat(60));
    console.log(`Commit: ${response.commitHash.substring(0, 8)}`);
    console.log(`Type: ${response.type.toUpperCase()}`);
    console.log(`Message: ${response.message}`);
    console.log('='.repeat(60) + '\n');

    // Also save to a log file
    this.saveResponseToFile(response);
  }

  /**
   * Get emoji for response type
   */
  private getEmojiForType(type: AgentResponse['type']): string {
    switch (type) {
      case 'celebration': return '🎉';
      case 'analysis': return '📊';
      case 'suggestion': return '💡';
      case 'warning': return '⚠️';
      default: return '🤖';
    }
  }

  /**
   * Save response to a log file
   */
  private saveResponseToFile(response: AgentResponse): void {
    try {
      const logDir = path.join(this.repoPath, '.git-agent');
      if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir, { recursive: true });
      }

      const logFile = path.join(logDir, 'responses.log');
      const logEntry = `${response.timestamp} | ${response.type} | ${response.commitHash} | ${response.message}\n`;
      
      fs.appendFileSync(logFile, logEntry);
    } catch (error) {
      console.error('Failed to save response to file:', error);
    }
  }

  /**
   * Get the current status of the agent
   */
  getStatus(): { isRunning: boolean; lastCommitHash: string | null; repoPath: string } {
    return {
      isRunning: this.isRunning,
      lastCommitHash: this.lastCommitHash,
      repoPath: this.repoPath
    };
  }

  /**
   * Manually trigger a check for new commits
   */
  async checkNow(): Promise<void> {
    if (!this.isRunning) {
      throw new Error('Agent is not running. Call start() first.');
    }
    await this.checkForNewCommits();
  }
}
