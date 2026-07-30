export interface GamificationResult {
  xpEarned: number;
  coinsEarned: number;
}

export function calculateReward(
  isCorrect: boolean,
  isAIQuestion: boolean,
  timeTakenMs: number
): GamificationResult {
  if (!isCorrect) {
    return { xpEarned: 0, coinsEarned: 0 };
  }

  const baseXP = isAIQuestion ? 20 : 10;
  
  // Speed combo multiplier
  let multiplier = 1.0;
  const timeTakenSeconds = timeTakenMs / 1000;

  if (timeTakenSeconds < 5) {
    multiplier = 1.5; // Fast answer combo!
  } else if (timeTakenSeconds < 10) {
    multiplier = 1.2;
  }

  const xpEarned = Math.floor(baseXP * multiplier);
  // Give 1 coin for every 10 XP earned
  const coinsEarned = Math.floor(xpEarned / 10);

  return { xpEarned, coinsEarned };
}

export function calculateLevel(totalXP: number): number {
  // Level 1: 0-99 XP
  // Level 2: 100-399 XP
  // Level 3: 400-899 XP
  // Level = floor(sqrt(totalXP / 100)) + 1
  return Math.floor(Math.sqrt(totalXP / 100)) + 1;
}

export function getXPForNextLevel(currentLevel: number): number {
  return Math.pow(currentLevel, 2) * 100;
}
