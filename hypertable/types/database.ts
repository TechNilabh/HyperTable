export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      participants: {
        Row: {
          id: string
          github_username: string
          email: string
          full_name: string
          avatar_url: string | null
          team_name: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          github_username: string
          email: string
          full_name: string
          avatar_url?: string | null
          team_name?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          github_username?: string
          email?: string
          full_name?: string
          avatar_url?: string | null
          team_name?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      pull_requests: {
        Row: {
          id: string
          participant_id: string
          github_pr_number: number
          github_pr_url: string
          repo_name: string
          title: string
          description: string | null
          lines_added: number
          lines_deleted: number
          files_changed: number
          ai_quality_score: number
          points_earned: number
          merged_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          participant_id: string
          github_pr_number: number
          github_pr_url: string
          repo_name: string
          title: string
          description?: string | null
          lines_added?: number
          lines_deleted?: number
          files_changed?: number
          ai_quality_score?: number
          points_earned: number
          merged_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          participant_id?: string
          github_pr_number?: number
          github_pr_url?: string
          repo_name?: string
          title?: string
          description?: string | null
          lines_added?: number
          lines_deleted?: number
          files_changed?: number
          ai_quality_score?: number
          points_earned?: number
          merged_at?: string | null
          created_at?: string
        }
      }
      achievements: {
        Row: {
          id: string
          name: string
          description: string | null
          icon_type: string | null
          points_required: number | null
          criteria: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          icon_type?: string | null
          points_required?: number | null
          criteria?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          icon_type?: string | null
          points_required?: number | null
          criteria?: Json | null
          created_at?: string
        }
      }
      user_achievements: {
        Row: {
          id: string
          participant_id: string
          achievement_id: string
          earned_at: string
        }
        Insert: {
          id?: string
          participant_id: string
          achievement_id: string
          earned_at?: string
        }
        Update: {
          id?: string
          participant_id?: string
          achievement_id?: string
          earned_at?: string
        }
      }
      leaderboard: {
        Row: {
          id: string
          participant_id: string
          total_points: number
          total_prs: number
          rank: number | null
          updated_at: string
        }
        Insert: {
          id?: string
          participant_id: string
          total_points?: number
          total_prs?: number
          rank?: number | null
          updated_at?: string
        }
        Update: {
          id?: string
          participant_id?: string
          total_points?: number
          total_prs?: number
          rank?: number | null
          updated_at?: string
        }
      }
      notes: {
        Row: {
          id: string
          participant_id: string
          pr_id: string | null
          title: string | null
          content: string
          note_type: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          participant_id: string
          pr_id?: string | null
          title?: string | null
          content: string
          note_type?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          participant_id?: string
          pr_id?: string | null
          title?: string | null
          content?: string
          note_type?: string
          created_at?: string
          updated_at?: string
        }
      }
      ai_issues: {
        Row: {
          id: string
          participant_id: string
          title: string
          description: string
          difficulty: string | null
          estimated_points: number | null
          file_path: string | null
          repo_name: string | null
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          participant_id: string
          title: string
          description: string
          difficulty?: string | null
          estimated_points?: number | null
          file_path?: string | null
          repo_name?: string | null
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          participant_id?: string
          title?: string
          description?: string
          difficulty?: string | null
          estimated_points?: number | null
          file_path?: string | null
          repo_name?: string | null
          status?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}