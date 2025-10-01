import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';

const execAsync = promisify(exec);

export interface GitStats {
  totalCommits: number;
  commitsToday: number;
  commitsThisWeek: number;
  commitsThisMonth: number;
  contributors: string[];
  mostActiveFile: string;
  linesAdded: number;
  linesDeleted: number;
}

export interface CommitAnalysis {
  complexity: 'low' | 'medium' | 'high';
  risk: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  category: 'feature' | 'bugfix' | 'refactor' | 'docs' | 'test' | 'other';
  suggestions: string[];
}

export class GitAgentUtils {
  private repoPath: string;

  constructor(repoPath: string = process.cwd()) {
    this.repoPath = repoPath;
  }

  /**
   * Get comprehensive git statistics for the repository
   */
  async getGitStats(): Promise<GitStats> {
    try {
      const [
        totalCommits,
        commitsToday,
        commitsThisWeek,
        commitsThisMonth,
        contributors,
        mostActiveFile,
        linesAdded,
        linesDeleted
      ] = await Promise.all([
        this.getTotalCommits(),
        this.getCommitsToday(),
        this.getCommitsThisWeek(),
        this.getCommitsThisMonth(),
        this.getContributors(),
        this.getMostActiveFile(),
        this.getLinesAdded(),
        this.getLinesDeleted()
      ]);

      return {
        totalCommits,
        commitsToday,
        commitsThisWeek,
        commitsThisMonth,
        contributors,
        mostActiveFile,
        linesAdded,
        linesDeleted
      };
    } catch (error) {
      console.error('Error getting git stats:', error);
      throw error;
    }
  }

  /**
   * Analyze a commit for complexity, risk, and impact
   */
  analyzeCommit(commitMessage: string, files: string[]): CommitAnalysis {
    const lowerMessage = commitMessage.toLowerCase();
    const lowerFiles = files.map(f => f.toLowerCase());

    // Determine category
    let category: CommitAnalysis['category'] = 'other';
    if (lowerMessage.includes('feat') || lowerMessage.includes('add') || lowerMessage.includes('implement')) {
      category = 'feature';
    } else if (lowerMessage.includes('fix') || lowerMessage.includes('bug') || lowerMessage.includes('resolve')) {
      category = 'bugfix';
    } else if (lowerMessage.includes('refactor') || lowerMessage.includes('clean') || lowerMessage.includes('optimize')) {
      category = 'refactor';
    } else if (lowerMessage.includes('doc') || lowerMessage.includes('readme') || lowerMessage.includes('comment')) {
      category = 'docs';
    } else if (lowerMessage.includes('test') || lowerMessage.includes('spec')) {
      category = 'test';
    }

    // Calculate complexity
    let complexity: CommitAnalysis['complexity'] = 'low';
    if (files.length > 10) {
      complexity = 'high';
    } else if (files.length > 5) {
      complexity = 'medium';
    }

    // Check for complex file types
    const hasComplexFiles = lowerFiles.some(f => 
      f.includes('component') || f.includes('hook') || f.includes('util') || f.includes('service')
    );
    if (hasComplexFiles && complexity === 'low') {
      complexity = 'medium';
    }

    // Calculate risk
    let risk: CommitAnalysis['risk'] = 'low';
    if (lowerFiles.some(f => f.includes('auth') || f.includes('security') || f.includes('config'))) {
      risk = 'high';
    } else if (lowerFiles.some(f => f.includes('api') || f.includes('route') || f.includes('middleware'))) {
      risk = 'medium';
    }

    // Calculate impact
    let impact: CommitAnalysis['impact'] = 'low';
    if (lowerFiles.some(f => f.includes('player') || f.includes('analytics') || f.includes('dashboard'))) {
      impact = 'high';
    } else if (lowerFiles.some(f => f.includes('ui') || f.includes('component') || f.includes('page'))) {
      impact = 'medium';
    }

    // Generate suggestions
    const suggestions: string[] = [];
    
    if (complexity === 'high') {
      suggestions.push('Consider breaking this into smaller commits for better code review');
    }
    
    if (risk === 'high') {
      suggestions.push('High-risk changes detected. Consider additional testing and review');
    }
    
    if (category === 'feature' && !lowerMessage.includes('test')) {
      suggestions.push('New features should include corresponding tests');
    }
    
    if (lowerFiles.some(f => f.includes('player')) && !lowerMessage.includes('validation')) {
      suggestions.push('Player data changes should include validation updates');
    }

    return {
      complexity,
      risk,
      impact,
      category,
      suggestions
    };
  }

  /**
   * Generate a personalized response based on commit analysis and git stats
   */
  generatePersonalizedResponse(
    commitInfo: { message: string; files: string[]; author: string },
    analysis: CommitAnalysis,
    gitStats: GitStats
  ): string {
    const { message, files, author } = commitInfo;
    const { complexity, risk, impact, category, suggestions } = analysis;
    
    // Base response based on category
    let baseResponse = '';
    
    switch (category) {
      case 'feature':
        baseResponse = `🚀 Great feature addition! This will enhance our football analytics platform.`;
        break;
      case 'bugfix':
        baseResponse = `🔧 Excellent bug fix! Maintaining code quality is crucial for our platform's reliability.`;
        break;
      case 'refactor':
        baseResponse = `♻️ Smart refactoring! Clean code makes our platform more maintainable.`;
        break;
      case 'docs':
        baseResponse = `📚 Documentation improvements! Clear docs help the team understand the codebase better.`;
        break;
      case 'test':
        baseResponse = `🧪 Testing improvements! Good test coverage ensures our platform works reliably.`;
        break;
      default:
        baseResponse = `👍 Good work! Every commit brings us closer to our goal.`;
    }

    // Add complexity feedback
    if (complexity === 'high') {
      baseResponse += ` This is a complex change - consider breaking it into smaller commits next time.`;
    }

    // Add risk feedback
    if (risk === 'high') {
      baseResponse += ` ⚠️ High-risk changes detected - make sure to test thoroughly!`;
    }

    // Add impact feedback
    if (impact === 'high') {
      baseResponse += ` 🎯 This will have a significant impact on our users - great work!`;
    }

    // Add suggestions
    if (suggestions.length > 0) {
      baseResponse += ` 💡 Suggestions: ${suggestions.join(' ')}`;
    }

    // Add encouragement based on git stats
    if (gitStats.commitsToday > 5) {
      baseResponse += ` 🔥 You're on fire today with ${gitStats.commitsToday} commits!`;
    }

    return baseResponse;
  }

  // Private helper methods
  private async getTotalCommits(): Promise<number> {
    const { stdout } = await execAsync('git rev-list --count HEAD', { cwd: this.repoPath });
    return parseInt(stdout.trim());
  }

  private async getCommitsToday(): Promise<number> {
    const { stdout } = await execAsync('git log --since="today" --oneline | wc -l', { cwd: this.repoPath });
    return parseInt(stdout.trim());
  }

  private async getCommitsThisWeek(): Promise<number> {
    const { stdout } = await execAsync('git log --since="1 week ago" --oneline | wc -l', { cwd: this.repoPath });
    return parseInt(stdout.trim());
  }

  private async getCommitsThisMonth(): Promise<number> {
    const { stdout } = await execAsync('git log --since="1 month ago" --oneline | wc -l', { cwd: this.repoPath });
    return parseInt(stdout.trim());
  }

  private async getContributors(): Promise<string[]> {
    const { stdout } = await execAsync('git log --format="%an" | sort | uniq', { cwd: this.repoPath });
    return stdout.trim().split('\n').filter(name => name.trim() !== '');
  }

  private async getMostActiveFile(): Promise<string> {
    const { stdout } = await execAsync('git log --name-only --pretty=format: | sort | uniq -c | sort -rn | head -1', { cwd: this.repoPath });
    const parts = stdout.trim().split(' ');
    return parts.length > 1 ? parts.slice(1).join(' ') : 'Unknown';
  }

  private async getLinesAdded(): Promise<number> {
    const { stdout } = await execAsync('git log --numstat --pretty=format: | awk \'{add+=$1} END {print add}\'', { cwd: this.repoPath });
    return parseInt(stdout.trim()) || 0;
  }

  private async getLinesDeleted(): Promise<number> {
    const { stdout } = await execAsync('git log --numstat --pretty=format: | awk \'{del+=$2} END {print del}\'', { cwd: this.repoPath });
    return parseInt(stdout.trim()) || 0;
  }
}
