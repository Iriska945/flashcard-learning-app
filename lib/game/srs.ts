export interface SRSData {
  cardId: string;
  interval: number; // in days
  repetition: number;
  easeFactor: number;
  nextReviewDate: number; // timestamp in ms
}

// 0: Incorrect (blackout)
// 1: Incorrect (but remembered after hint)
// 2: Correct (but hard, used hint)
// 3: Correct (easy, first try)
export type Grade = 0 | 1 | 2 | 3;

export function calculateNextReview(grade: Grade, currentData?: SRSData): SRSData {
  let { interval, repetition, easeFactor } = currentData || {
    interval: 0,
    repetition: 0,
    easeFactor: 2.5,
  };

  if (grade >= 2) {
    if (repetition === 0) {
      interval = 1;
    } else if (repetition === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetition++;
  } else {
    repetition = 0;
    interval = 1;
  }

  easeFactor = easeFactor + (0.1 - (3 - grade) * (0.08 + (3 - grade) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  // Add the interval (in days) to the current date
  const nextReviewDate = Date.now() + interval * 24 * 60 * 60 * 1000;

  return {
    cardId: currentData?.cardId || "", // This will be set by the caller
    interval,
    repetition,
    easeFactor,
    nextReviewDate,
  };
}
