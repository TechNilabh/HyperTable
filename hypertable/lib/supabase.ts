import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/database';

// Create Supabase client for client-side
export const supabase = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Create Supabase admin client for server-side operations
export const supabaseAdmin = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Helper functions for common operations

/**
 * Fetch leaderboard data
 */
export async function getLeaderboard(limit = 50) {
  const { data, error } = await supabase
    .from('leaderboard')
    .select(`
      *,
      participant:participants(*)
    `)
    .order('rank', { ascending: true })
    .limit(limit);

  if (error) throw error;
  return data;
}

/**
 * Fetch participant by GitHub username
 */
export async function getParticipantByGithub(githubUsername: string) {
  const { data, error } = await supabase
    .from('participants')
    .select('*')
    .eq('github_username', githubUsername)
    .single();

  if (error) throw error;
  return data;
}

/**
 * Fetch all pull requests for a participant
 */
export async function getParticipantPRs(participantId: string) {
  const { data, error } = await supabase
    .from('pull_requests')
    .select('*')
    .eq('participant_id', participantId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

/**
 * Fetch achievements for a participant
 */
export async function getUserAchievements(participantId: string) {
  const { data, error } = await supabase
    .from('user_achievements')
    .select(`
      *,
      achievement:achievements(*)
    `)
    .eq('participant_id', participantId)
    .order('earned_at', { ascending: false });

  if (error) throw error;
  return data;
}

/**
 * Create a new participant
 */
export async function createParticipant(participantData: {
  github_username: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  team_name?: string;
}) {
  const { data, error } = await supabase
    .from('participants')
    .insert(participantData)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Create a new pull request entry
 */
export async function createPullRequest(prData: {
  participant_id: string;
  github_pr_number: number;
  github_pr_url: string;
  repo_name: string;
  title: string;
  description?: string;
  lines_added?: number;
  lines_deleted?: number;
  files_changed?: number;
  ai_quality_score?: number;
  points_earned: number;
  merged_at: string;
}) {
  const { data, error } = await supabase
    .from('pull_requests')
    .insert(prData)
    .select()
    .single();

  if (error) throw error;

  // Update leaderboard
  await updateLeaderboard(prData.participant_id);
  
  return data;
}

/**
 * Update leaderboard for a participant
 */
export async function updateLeaderboard(participantId: string) {
  // Calculate total points and PRs
  const { data: prs } = await supabase
    .from('pull_requests')
    .select('points_earned')
    .eq('participant_id', participantId);

  const totalPoints = prs?.reduce((sum, pr) => sum + pr.points_earned, 0) || 0;
  const totalPRs = prs?.length || 0;

  // Upsert leaderboard entry
  const { error } = await supabase
    .from('leaderboard')
    .upsert({
      participant_id: participantId,
      total_points: totalPoints,
      total_prs: totalPRs,
      updated_at: new Date().toISOString(),
    });

  if (error) throw error;

  // Recalculate ranks
  await recalculateRanks();
}

/**
 * Recalculate all ranks in leaderboard
 */
async function recalculateRanks() {
  const { data: leaderboard } = await supabase
    .from('leaderboard')
    .select('*')
    .order('total_points', { ascending: false });

  if (!leaderboard) return;

  const updates = leaderboard.map((entry, index) => ({
    id: entry.id,
    rank: index + 1,
  }));

  for (const update of updates) {
    await supabase
      .from('leaderboard')
      .update({ rank: update.rank })
      .eq('id', update.id);
  }
}

/**
 * Award achievement to user
 */
export async function awardAchievement(
  participantId: string,
  achievementId: string
) {
  const { data, error } = await supabase
    .from('user_achievements')
    .insert({
      participant_id: participantId,
      achievement_id: achievementId,
    })
    .select()
    .single();

  if (error) {
    // Ignore if already awarded (unique constraint)
    if (error.code === '23505') return null;
    throw error;
  }

  return data;
}

/**
 * Create a note
 */
export async function createNote(noteData: {
  participant_id: string;
  pr_id?: string;
  title?: string;
  content: string;
  note_type?: 'general' | 'pr_comment' | 'idea';
}) {
  const { data, error } = await supabase
    .from('notes')
    .insert(noteData)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Fetch notes for a participant
 */
export async function getParticipantNotes(
  participantId: string,
  noteType?: string
) {
  let query = supabase
    .from('notes')
    .select('*')
    .eq('participant_id', participantId);

  if (noteType) {
    query = query.eq('note_type', noteType);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

/**
 * Create AI-generated issue
 */
export async function createAIIssue(issueData: {
  participant_id: string;
  title: string;
  description: string;
  difficulty?: string;
  estimated_points?: number;
  file_path?: string;
  repo_name?: string;
}) {
  const { data, error } = await supabase
    .from('ai_issues')
    .insert(issueData)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Get AI issues for a repo
 */
export async function getAIIssues(repoName?: string, status?: string) {
  let query = supabase.from('ai_issues').select('*');

  if (repoName) {
    query = query.eq('repo_name', repoName);
  }

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

/**
 * Subscribe to real-time leaderboard updates
 */
export function subscribeToLeaderboard(callback: (payload: any) => void) {
  return supabase
    .channel('leaderboard-changes')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'leaderboard',
      },
      callback
    )
    .subscribe();
}

/**
 * Subscribe to real-time PR updates
 */
export function subscribeToPRs(callback: (payload: any) => void) {
  return supabase
    .channel('pr-changes')
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'pull_requests',
      },
      callback
    )
    .subscribe();
}