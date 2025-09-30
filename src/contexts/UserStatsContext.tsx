import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { doc, getDoc, setDoc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface UserStats {
  totalPoints: number;
  challengesCompleted: number;
  totalChallenges: number;
  quizScore: number;
  quizzesTaken: number;
  gamesPlayed: number;
  level: number;
}

interface UserStatsContextType {
  stats: UserStats;
  addPoints: (points: number) => void;
  completeChallenge: () => void;
  updateQuizScore: (score: number) => void;
  incrementGamesPlayed: () => void;
  takeQuiz: () => void;
}

const UserStatsContext = createContext<UserStatsContextType | undefined>(undefined);

export const useUserStats = () => {
  const context = useContext(UserStatsContext);
  if (!context) {
    throw new Error("useUserStats must be used within UserStatsProvider");
  }
  return context;
};

export const UserStatsProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  
  const [stats, setStats] = useState<UserStats>({
    totalPoints: 0,
    challengesCompleted: 0,
    totalChallenges: 20,
    quizScore: 0,
    quizzesTaken: 0,
    gamesPlayed: 0,
    level: 1,
  });

  // Load user stats from Firebase when user changes
  useEffect(() => {
    if (!user?.email) return;

    const userStatsRef = doc(db, 'userStats', user.email);
    
    // Real-time listener for user stats
    const unsubscribe = onSnapshot(userStatsRef, (doc) => {
      if (doc.exists()) {
        setStats(doc.data() as UserStats);
      } else {
        // Create initial stats if they don't exist
        const initialStats = {
          totalPoints: 0,
          challengesCompleted: 0,
          totalChallenges: 20,
          quizScore: 0,
          quizzesTaken: 0,
          gamesPlayed: 0,
          level: 1,
        };
        setDoc(userStatsRef, initialStats);
        setStats(initialStats);
      }
    });

    return () => unsubscribe();
  }, [user?.email]);

  const saveStats = async (newStats: UserStats) => {
    if (!user?.email) return;
    
    const userStatsRef = doc(db, 'userStats', user.email);
    await setDoc(userStatsRef, newStats);
  };

  const addPoints = async (points: number) => {
    if (!user?.email) return;
    
    const userStatsRef = doc(db, 'userStats', user.email);
    const newStats = { 
      ...stats, 
      totalPoints: stats.totalPoints + points 
    };
    newStats.level = Math.floor(newStats.totalPoints / 1000) + 1;
    await setDoc(userStatsRef, newStats);
  };

  const completeChallenge = async () => {
    if (!user?.email) return;
    
    const userStatsRef = doc(db, 'userStats', user.email);
    const newStats = { ...stats, challengesCompleted: stats.challengesCompleted + 1 };
    await setDoc(userStatsRef, newStats);
  };

  const updateQuizScore = async (score: number) => {
    if (!user?.email) return;
    
    const userStatsRef = doc(db, 'userStats', user.email);
    const newStats = { ...stats, quizScore: Math.max(stats.quizScore, score) };
    await setDoc(userStatsRef, newStats);
  };

  const incrementGamesPlayed = async () => {
    if (!user?.email) return;
    
    const userStatsRef = doc(db, 'userStats', user.email);
    const newStats = { ...stats, gamesPlayed: stats.gamesPlayed + 1 };
    await setDoc(userStatsRef, newStats);
  };

  const takeQuiz = async () => {
    if (!user?.email) return;
    
    const userStatsRef = doc(db, 'userStats', user.email);
    const newStats = { ...stats, quizzesTaken: stats.quizzesTaken + 1 };
    await setDoc(userStatsRef, newStats);
  };

  return (
    <UserStatsContext.Provider value={{ stats, addPoints, completeChallenge, updateQuizScore, incrementGamesPlayed, takeQuiz }}>
      {children}
    </UserStatsContext.Provider>
  );
};