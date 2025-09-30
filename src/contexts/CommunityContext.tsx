import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { collection, addDoc, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface CommunityActivity {
  id: string;
  userName: string;
  message: string;
  timeAgo: string;
  timestamp: Date;
}

interface CommunityContextType {
  recentActivity: CommunityActivity[];
  addActivity: (userName: string, message: string) => void;
}

const CommunityContext = createContext<CommunityContextType | undefined>(undefined);

export const useCommunity = () => {
  const context = useContext(CommunityContext);
  if (!context) {
    throw new Error("useCommunity must be used within CommunityProvider");
  }
  return context;
};

export const CommunityProvider = ({ children }: { children: ReactNode }) => {
  const [recentActivity, setRecentActivity] = useState<CommunityActivity[]>([]);

  // Real-time listener for community messages
  useEffect(() => {
    const messagesRef = collection(db, 'communityMessages');
    const q = query(messagesRef, orderBy('timestamp', 'desc'), limit(50));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const messages: CommunityActivity[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        messages.push({
          id: doc.id,
          userName: data.userName,
          message: data.message,
          timeAgo: getTimeAgo(data.timestamp.toDate()),
          timestamp: data.timestamp.toDate(),
        });
      });
      setRecentActivity(messages);
    });

    return () => unsubscribe();
  }, []);

  const addActivity = async (userName: string, message: string) => {
    const messagesRef = collection(db, 'communityMessages');
    await addDoc(messagesRef, {
      userName,
      message,
      timestamp: new Date(),
    });
  };

  // Helper function to calculate time ago
  const getTimeAgo = (date: Date): string => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <CommunityContext.Provider value={{ recentActivity, addActivity }}>
      {children}
    </CommunityContext.Provider>
  );
};