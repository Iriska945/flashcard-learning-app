import { doc, getDoc, setDoc, updateDoc, increment, collection, query, where, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "./config";
import { SRSData } from "../game/srs";
import { ACHIEVEMENTS } from "../game/achievements";

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  totalXP: number;
  coins: number;
  unlockedAvatars: string[];
  currentAvatar: string;
  lastLoginDate?: string; // YYYY-MM-DD
  streakCount?: number;
  srsData?: Record<string, SRSData>;
  weeklyXP?: number;
  lastWeekReset?: string; // ISO week string or timestamp
  league?: "Бронза" | "Серебро" | "Золото";
  achievements?: string[]; // IDs of unlocked achievements
  unlockedPets?: string[];
  currentPet?: string | null;
}

const DEFAULT_AVATAR = "/avatars/1.png";

export async function getUserProfile(uid: string, email: string | null, displayName: string | null): Promise<UserProfile> {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    const data = userSnap.data() as UserProfile;
    // Handle migrations for old accounts
    let needsUpdate = false;
    const updates: Partial<UserProfile> = {};

    if (data.streakCount === undefined) {
      data.streakCount = 0;
      data.lastLoginDate = "";
      data.srsData = {};
      updates.streakCount = 0;
      updates.lastLoginDate = "";
      updates.srsData = {};
      needsUpdate = true;
    }

    if (data.league === undefined) {
      data.league = "Бронза";
      data.weeklyXP = 0;
      data.lastWeekReset = "";
      data.achievements = [];
      updates.league = "Бронза";
      updates.weeklyXP = 0;
      updates.lastWeekReset = "";
      updates.achievements = [];
      needsUpdate = true;
    }

    if (data.unlockedPets === undefined) {
      data.unlockedPets = [];
      data.currentPet = null;
      updates.unlockedPets = [];
      updates.currentPet = null;
      needsUpdate = true;
    }

    // Weekly reset calculation
    const d = new Date();
    d.setUTCHours(0,0,0,0);
    d.setUTCDate(d.getUTCDate() - d.getUTCDay()); // Sunday
    const currentWeekStr = d.toISOString().split('T')[0];

    if (data.lastWeekReset !== currentWeekStr) {
      // It's a new week! Reset their weeklyXP.
      // (We could implement promotion/demotion logic here by fetching top users, 
      // but without a backend, we'll just reset for now and let the leaderboard page handle display).
      data.weeklyXP = 0;
      data.lastWeekReset = currentWeekStr;
      updates.weeklyXP = 0;
      updates.lastWeekReset = currentWeekStr;
      needsUpdate = true;
    }
    
    // Streak calculation
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    if (data.lastLoginDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      
      let newStreak = data.streakCount || 0;
      if (data.lastLoginDate === yesterdayStr) {
        newStreak += 1;
      } else {
        newStreak = 1; // reset streak, but you logged in today so it's 1
      }
      
      data.lastLoginDate = today;
      data.streakCount = newStreak;
      
      updates.lastLoginDate = today;
      updates.streakCount = newStreak;
      needsUpdate = true;
    }

    if (needsUpdate) {
      updateDoc(userRef, updates).catch(console.error);
    }

    return data;
  } else {
    // Create new profile
    const d = new Date();
    d.setUTCHours(0,0,0,0);
    d.setUTCDate(d.getUTCDate() - d.getUTCDay()); // Sunday
    const currentWeekStr = d.toISOString().split('T')[0];

    const newProfile: UserProfile = {
      uid,
      email,
      displayName,
      totalXP: 0,
      coins: 0,
      unlockedAvatars: [DEFAULT_AVATAR],
      currentAvatar: DEFAULT_AVATAR,
      lastLoginDate: "",
      streakCount: 0,
      srsData: {},
      weeklyXP: 0,
      lastWeekReset: currentWeekStr,
      league: "Бронза",
      achievements: [],
      unlockedPets: [],
      currentPet: null,
    };
    await setDoc(userRef, newProfile);
    return newProfile;
  }
}

export async function addProgress(uid: string, xpToAdd: number, coinsToAdd: number) {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    totalXP: increment(xpToAdd),
    weeklyXP: increment(xpToAdd),
    coins: increment(coinsToAdd)
  });
}

export async function buyAvatar(uid: string, avatarUrl: string, cost: number) {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) throw new Error("User not found");
  
  const data = userSnap.data() as UserProfile;
  
  if (data.coins < cost) {
    throw new Error("Not enough coins");
  }
  
  if (data.unlockedAvatars.includes(avatarUrl)) {
    throw new Error("Avatar already unlocked");
  }

  await updateDoc(userRef, {
    coins: increment(-cost),
    unlockedAvatars: [...data.unlockedAvatars, avatarUrl],
    currentAvatar: avatarUrl // Auto-equip
  });
}

export async function equipAvatar(uid: string, avatarUrl: string) {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    currentAvatar: avatarUrl
  });
}

export async function buyPet(uid: string, petUrl: string, cost: number) {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) throw new Error("User not found");
  
  const data = userSnap.data() as UserProfile;
  
  if (data.coins < cost) {
    throw new Error("Недостаточно монет");
  }
  
  const currentPets = data.unlockedPets || [];
  if (currentPets.includes(petUrl)) {
    throw new Error("Питомец уже куплен");
  }

  await updateDoc(userRef, {
    coins: increment(-cost),
    unlockedPets: [...currentPets, petUrl],
    currentPet: petUrl // Auto-equip
  });
}

export async function equipPet(uid: string, petUrl: string | null) {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    currentPet: petUrl
  });
}

export async function updateCardSRS(uid: string, srs: SRSData) {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    [`srsData.${srs.cardId}`]: srs
  });
}

export async function updateDailyStreak(uid: string, currentDateStr: string, newStreak: number) {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    lastLoginDate: currentDateStr,
    streakCount: newStreak
  });
}

export async function getLeaderboard(league: string, limitCount: number = 20): Promise<UserProfile[]> {
  const usersRef = collection(db, "users");
  
  const q = query(
    usersRef, 
    where("league", "==", league),
    orderBy("weeklyXP", "desc"),
    limit(limitCount)
  );

  const querySnapshot = await getDocs(q);
  const users: UserProfile[] = [];
  querySnapshot.forEach((docSnap) => {
    users.push(docSnap.data() as UserProfile);
  });
  
  return users;
}

export async function checkAndUnlockAchievements(uid: string): Promise<string[]> {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);
  if (!userSnap.exists()) return [];
  
  const data = userSnap.data() as UserProfile;
  const currentAchievements = data.achievements || [];
  const newlyUnlocked: string[] = [];
  
  // Check conditions
  if (!currentAchievements.includes("first_blood") && data.totalXP > 0) newlyUnlocked.push("first_blood");
  if (!currentAchievements.includes("streak_3") && (data.streakCount || 0) >= 3) newlyUnlocked.push("streak_3");
  if (!currentAchievements.includes("streak_7") && (data.streakCount || 0) >= 7) newlyUnlocked.push("streak_7");
  if (!currentAchievements.includes("rich") && data.coins >= 100) newlyUnlocked.push("rich");
  if (!currentAchievements.includes("scholar") && data.totalXP >= 500) newlyUnlocked.push("scholar");
  if (!currentAchievements.includes("master") && data.totalXP >= 2000) newlyUnlocked.push("master");
  
  if (newlyUnlocked.length > 0) {
    await updateDoc(userRef, {
      achievements: [...currentAchievements, ...newlyUnlocked]
    });
    return newlyUnlocked;
  }
  
  return [];
}

const memoryPointsStore = new Map<string, number>();

export function getInMemoryLoyaltyPoints(phone: string): number {
  const normalizedPhone = phone.replace(/\D/g, "");
  return memoryPointsStore.get(normalizedPhone) || 0;
}

export function resetMemoryPointsStore(): void {
  memoryPointsStore.clear();
}

export async function updateUserLoyaltyPoints(
  phone: string,
  points: number,
  action: "add_points" | "set_points" = "add_points"
): Promise<number> {
  const normalizedPhone = phone.replace(/\D/g, "");
  const currentInMemory = memoryPointsStore.get(normalizedPhone) || 0;
  const targetPoints = action === "set_points" ? points : currentInMemory + points;
  memoryPointsStore.set(normalizedPhone, targetPoints);

  try {
    const userRef = doc(db, "users", normalizedPhone);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      const data = snap.data();
      const currentPoints =
        typeof data.coins === "number"
          ? data.coins
          : typeof data.points === "number"
          ? data.points
          : 0;
      const newPoints = action === "set_points" ? points : currentPoints + points;
      await updateDoc(userRef, { coins: newPoints, points: newPoints });
      memoryPointsStore.set(normalizedPhone, newPoints);
      return newPoints;
    } else {
      await setDoc(
        userRef,
        { phone: normalizedPhone, coins: targetPoints, points: targetPoints },
        { merge: true }
      );
      return targetPoints;
    }
  } catch (_e) {
    return targetPoints;
  }
}


