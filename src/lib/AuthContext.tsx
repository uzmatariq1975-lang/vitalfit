import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface AuthContextType {
  user: (User & { full_name?: string, avatar_url?: string, profile?: any }) | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Fetch or create profile
        const profileDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        let profileData = profileDoc.exists() ? profileDoc.data() : null;

        if (!profileData) {
          profileData = {
            display_name: firebaseUser.displayName,
            avatar_url: firebaseUser.photoURL,
            level: 1,
            xp: 0,
            xp_max: 1000,
            steps_today: 0,
            steps_goal: 10000,
            calories_today: 0,
            calories_goal: 2000,
            study_minutes_today: 0,
            study_minutes_goal: 120,
            created_at: new Date().toISOString()
          };
          await setDoc(doc(db, 'users', firebaseUser.uid), profileData);
        }

        setUser({
          ...firebaseUser,
          full_name: firebaseUser.displayName || "User",
          avatar_url: firebaseUser.photoURL || "",
          profile: profileData
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
