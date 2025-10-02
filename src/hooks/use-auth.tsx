
"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { AppUser, createUser, getUser, UserData } from '@/services/user';

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserData = useCallback(async (firebaseUser: User | null) => {
    if (firebaseUser) {
      const userDataFromDb = await getUser(firebaseUser.uid);

      if (userDataFromDb) {
        // User exists in Firestore, combine auth data and Firestore data
        setUser({
          ...firebaseUser,
          ...userDataFromDb,
        });
      } else {
        // This is a new user, create a new document for them in Firestore
        const newUser: UserData = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName || 'User',
          username: firebaseUser.email?.split('@')[0] || `user_${firebaseUser.uid.substring(0, 5)}`,
          photoURL: firebaseUser.photoURL || undefined,
          points: 0,
          completedModules: [],
        };

        await createUser(firebaseUser.uid, newUser);

        // Set the user state with the newly created and complete user data
        setUser({
          ...firebaseUser,
          ...newUser,
        });
      }
    } else {
      // User is logged out
      setUser(null);
    }
    setLoading(false);
  }, []);


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: User | null) => {
      fetchUserData(firebaseUser);
    });

    return () => unsubscribe();
  }, [fetchUserData]);

  const refreshUser = useCallback(() => {
    if (auth.currentUser) {
        setLoading(true);
        fetchUserData(auth.currentUser);
    }
  }, [fetchUserData]);

  return (
    <AuthContext.Provider value={{ user, loading, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const useUser = () => {
    const context = useAuth();
    return context.user;
}
