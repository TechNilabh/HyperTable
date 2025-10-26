// Participant types
export interface Participant {
  id: string;
  github_username: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  team_name?: string;
  created_at: string;
  updated_at: string;
}

// Pull Request types
export interface PullRequest {
  id: string;
  participant_id: string;
  github_pr_number: number;
  github_pr_url: string;
  repo_name: string;
  title: string;
  description?: string;
  lines_added: number;
  lines_deleted: number;
  files_changed: number;
  ai_quality_score: number;
  points_earned: number;
  merged_at?: string;
  created_at: string;
}

// Achievement types
export interface Achievement {
  id: string;
  name: string;
  description?: string;
  icon_type?: string;
  points_required?: number;
  criteria?: AchievementCriteria;
  created_at: string;
}

export interface AchievementCriteria {
  pr_count?: number;
  daily_pr_count?: number;
  time_range?: string;
  high_quality_prs?: number;
  reviews_given?: number;
  [key: string]: any;
}

export interface UserAchievement {
  id: string;
  participant_id: string;
  achievement_id: string;
  earned_at: string;
  achievement?: Achievement;
}

// Leaderboard types
export interface LeaderboardEntry {
  id: string;
  participant_id: string;
  total_points: number;
  total_prs: number;
  rank?: number;
  updated_at: string;
  participant?: Participant;
}

// Note types
export type NoteType = 'general' | 'pr_comment' | 'idea';

export interface Note {
  id: string;
  participant_id: string;
  pr_id?: string;
  title?: string;
  content: string;
  note_type: NoteType;
  created_at: string;
  updated_at: string;
}

// AI Issue types
export type IssueDifficulty = 'easy' | 'medium' | 'hard';
export type IssueStatus = 'open' | 'claimed' | 'completed';

export interface AIIssue {
  id: string;
  participant_id: string;
  title: string;
  description: string;
  difficulty?: IssueDifficulty;
  estimated_points?: number;
  file_path?: string;
  repo_name?: string;
  status: IssueStatus;
  created_at: string;
}

// GitHub types
export interface GitHubPRWebhook {
  action: string;
  number: number;
  pull_request: {
    id: number;
    number: number;
    title: string;
    body: string;
    html_url: string;
    user: {
      login: string;
      avatar_url: string;
    };
    merged: boolean;
    merged_at: string | null;
    additions: number;
    deletions: number;
    changed_files: number;
    base: {
      repo: {
        name: string;
        full_name: string;
      };
    };
  };
}

// AI Analysis types
export interface PRAnalysis {
  quality_score: number;
  summary: string;
  strengths: string[];
  suggestions: string[];
  complexity: 'low' | 'medium' | 'high';
}

// Points calculation
export interface PointsBreakdown {
  base_points: number;
  lines_bonus: number;
  quality_bonus: number;
  time_bonus: number;
  help_bonus: number;
  documentation_bonus: number;
  tests_bonus: number;
  total: number;
}

// UI Component types
export interface TronButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export interface TronCardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  glowColor?: 'blue' | 'orange';
  animated?: boolean;
}

// Music Player types
export interface Track {
  title: string;
  url: string;
  duration: number;
}

export interface MusicPlayerState {
  isPlaying: boolean;
  currentTrack: Track | null;
  volume: number;
  currentTime: number;
}

// Game types (for Light Cycle mini-game)
export interface GameState {
  score: number;
  highScore: number;
  isPlaying: boolean;
  isPaused: boolean;
  lives: number;
}

export interface Cycle {
  x: number;
  y: number;
  direction: 'up' | 'down' | 'left' | 'right';
  trail: { x: number; y: number }[];
  color: string;
  speed: number;
}

// Real-time subscription types
export interface RealtimeMessage {
  event: 'INSERT' | 'UPDATE' | 'DELETE';
  schema: string;
  table: string;
  commit_timestamp: string;
  eventType: string;
  new: any;
  old: any;
}