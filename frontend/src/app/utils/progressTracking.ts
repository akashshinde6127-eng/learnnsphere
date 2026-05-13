export interface QuizResult {
  quizId: string;
  score: number;
  totalPoints: number;
  percentage: number;
  timeTaken: number; // in seconds
  completedAt: number; // timestamp
  passed: boolean;
}

export interface LabResult {
  labId: string;
  completedAt: number; // timestamp
  timeTaken: number; // in seconds
  stepsCompleted: number;
  totalSteps: number;
}

export interface UserProgress {
  username: string;
  quizResults: QuizResult[];
  labResults: LabResult[];
  totalPoints: number;
  rank: number;
}

export interface LeaderboardEntry {
  username: string;
  totalPoints: number;
  labsCompleted: number;
  quizzesCompleted: number;
  averageScore: number;
  fastestLabTime: number;
}

const STORAGE_KEY = 'learnsphere_progress';
const LEADERBOARD_KEY = 'learnsphere_leaderboard';

export function getUsername(): string {
  let username = localStorage.getItem('learnsphere_username');
  if (!username) {
    username = `Student${Math.floor(Math.random() * 10000)}`;
    localStorage.setItem('learnsphere_username', username);
  }
  return username;
}

export function setUsername(name: string): void {
  localStorage.setItem('learnsphere_username', name);
  const progress = getUserProgress();
  progress.username = name;
  saveUserProgress(progress);
  updateLeaderboard();
}

export function getUserProgress(): UserProgress {
  const username = getUsername();
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    try {
      const progress = JSON.parse(stored);
      progress.username = username;
      return progress;
    } catch (e) {
      console.error('Error parsing progress', e);
    }
  }

  return {
    username,
    quizResults: [],
    labResults: [],
    totalPoints: 0,
    rank: 0,
  };
}

export function saveUserProgress(progress: UserProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function addQuizResult(result: QuizResult): void {
  const progress = getUserProgress();

  // Find if quiz was already taken
  const existingIndex = progress.quizResults.findIndex(
    (r) => r.quizId === result.quizId
  );

  if (existingIndex >= 0) {
    // Keep the best score
    if (result.score > progress.quizResults[existingIndex].score) {
      progress.totalPoints -= progress.quizResults[existingIndex].score;
      progress.totalPoints += result.score;
      progress.quizResults[existingIndex] = result;
    }
  } else {
    progress.quizResults.push(result);
    progress.totalPoints += result.score;
  }

  saveUserProgress(progress);
  updateLeaderboard();
}

export function addLabResult(result: LabResult): void {
  const progress = getUserProgress();

  // Find if lab was already completed
  const existingIndex = progress.labResults.findIndex(
    (r) => r.labId === result.labId
  );

  const labPoints = 50; // Base points for completing a lab
  const speedBonus = Math.max(0, 50 - Math.floor(result.timeTaken / 10)); // Faster = more points

  if (existingIndex >= 0) {
    // Update if completed faster
    if (result.timeTaken < progress.labResults[existingIndex].timeTaken) {
      const oldPoints = 50 + Math.max(0, 50 - Math.floor(progress.labResults[existingIndex].timeTaken / 10));
      const newPoints = labPoints + speedBonus;
      progress.totalPoints = progress.totalPoints - oldPoints + newPoints;
      progress.labResults[existingIndex] = result;
    }
  } else {
    progress.labResults.push(result);
    progress.totalPoints += labPoints + speedBonus;
  }

  saveUserProgress(progress);
  updateLeaderboard();
}

export function getLeaderboard(): LeaderboardEntry[] {
  const stored = localStorage.getItem(LEADERBOARD_KEY);

  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Error parsing leaderboard', e);
    }
  }

  return [];
}

export function updateLeaderboard(): void {
  const progress = getUserProgress();
  let leaderboard = getLeaderboard();

  // Calculate stats
  const averageScore =
    progress.quizResults.length > 0
      ? progress.quizResults.reduce((sum, r) => sum + r.percentage, 0) /
        progress.quizResults.length
      : 0;

  const fastestLabTime =
    progress.labResults.length > 0
      ? Math.min(...progress.labResults.map((r) => r.timeTaken))
      : 0;

  const entry: LeaderboardEntry = {
    username: progress.username,
    totalPoints: progress.totalPoints,
    labsCompleted: progress.labResults.length,
    quizzesCompleted: progress.quizResults.length,
    averageScore,
    fastestLabTime,
  };

  // Update or add entry
  const existingIndex = leaderboard.findIndex(
    (e) => e.username === progress.username
  );

  if (existingIndex >= 0) {
    leaderboard[existingIndex] = entry;
  } else {
    leaderboard.push(entry);
  }

  // Sort by total points
  leaderboard.sort((a, b) => b.totalPoints - a.totalPoints);

  // Keep top 100
  leaderboard = leaderboard.slice(0, 100);

  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
}

export function getQuizHistory(quizId: string): QuizResult | null {
  const progress = getUserProgress();
  return progress.quizResults.find((r) => r.quizId === quizId) || null;
}

export function getLabHistory(labId: string): LabResult | null {
  const progress = getUserProgress();
  return progress.labResults.find((r) => r.labId === labId) || null;
}

export function getStats() {
  const progress = getUserProgress();
  const leaderboard = getLeaderboard();
  const rank = leaderboard.findIndex((e) => e.username === progress.username) + 1;

  return {
    totalPoints: progress.totalPoints,
    rank: rank || leaderboard.length + 1,
    totalUsers: leaderboard.length,
    quizzesTaken: progress.quizResults.length,
    labsCompleted: progress.labResults.length,
    averageQuizScore:
      progress.quizResults.length > 0
        ? Math.round(
            progress.quizResults.reduce((sum, r) => sum + r.percentage, 0) /
              progress.quizResults.length
          )
        : 0,
  };
}
