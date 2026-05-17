import React, { createContext, useContext, useEffect, useState } from "react";
import { User, onAuthStateChanged, GoogleAuthProvider } from "firebase/auth";
import { auth, testConnection, login } from "../lib/firebase";

interface FirebaseContextType {
  user: User | null;
  loading: boolean;
  initialized: boolean;
  accessToken: string | null;
  loginWithGoogle: () => Promise<void>;
  setAccessToken: (token: string | null) => void;
}

const FirebaseContext = createContext<FirebaseContextType>({
  user: null,
  loading: true,
  initialized: false,
  accessToken: null,
  loginWithGoogle: async () => {},
  setAccessToken: () => {},
});

export const useFirebase = () => useContext(FirebaseContext);

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const loginWithGoogle = async () => {
    try {
      const result = await login();
      const credential = GoogleAuthProvider.credentialFromResult(result);
      if (credential?.accessToken) {
        setAccessToken(credential.accessToken);
      }
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  useEffect(() => {
    testConnection(); // Verify connectivity on boot as per skill
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
      setInitialized(true);
      if (!user) setAccessToken(null);
    });

    return () => unsubscribe();
  }, []);

  return (
    <FirebaseContext.Provider value={{ user, loading, initialized, accessToken, loginWithGoogle, setAccessToken }}>
      {children}
    </FirebaseContext.Provider>
  );
};
