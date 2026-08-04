import { useState, useEffect } from 'react';
import { UserProfile } from '../types';

const AUTH_KEY = 'pt_user_auth_v1';

export function useAuth() {
  const [user, setUser] = useState<UserProfile | null>(() => {
    if (typeof window === 'undefined') return null;
    const saved = localStorage.getItem(AUTH_KEY);
    if (saved) {
      try {
        return JSON.parse(saved) as UserProfile;
      } catch {
        return null;
      }
    }
    return null;
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Brief delay to avoid flash of login screen for already-logged-in users
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  const login = (name: string, phoneNumber: string) => {
    const profile: UserProfile = {
      name: name.trim(),
      phoneNumber: phoneNumber.trim(),
      loggedInAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(profile));
    } catch (e) {
      console.error('Failed to persist user profile', e);
    }

    setUser(profile);
    return profile;
  };

  const logout = () => {
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch (e) {
      console.error('Failed to clear user profile', e);
    }
    setUser(null);
  };

  const updateProfile = (updates: Partial<Pick<UserProfile, 'name' | 'phoneNumber'>>) => {
    if (!user) return;

    const updated: UserProfile = {
      ...user,
      ...updates
    };

    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to update user profile', e);
    }

    setUser(updated);
  };

  return {
    user,
    isLoading,
    isLoggedIn: !!user,
    login,
    logout,
    updateProfile
  };
}
