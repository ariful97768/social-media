"use client";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  User,
  UserCredential,
} from "firebase/auth";
import { createContext, ReactNode, useEffect, useState } from "react";
import auth from "../../firebase.config";

interface Context {
  login: ({
    email,
    pass,
  }: {
    email: string;
    pass: string;
  }) => Promise<UserCredential>;
  signup: ({
    email,
    pass,
  }: {
    email: string;
    pass: string;
  }) => Promise<UserCredential>;
  user: User | null;
  setUser: (user: User | null) => void;
  loader: boolean;
}

export const AuthContext = createContext<Context | null>(null);

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [loader, setLoader] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const login = async ({ email, pass }: { email: string; pass: string }) => {
    setLoader(true);
    return signInWithEmailAndPassword(auth, email, pass);
  };

  const signup = ({ email, pass }: { email: string; pass: string }) => {
    setLoader(true);
    return createUserWithEmailAndPassword(auth, email, pass);
  };

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
      setLoader(false);
    });
    return () => unSubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ login, signup, user, setUser, loader }}>
      {children}
    </AuthContext.Provider>
  );
}
