"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type UserRole = "BOARD_ADMIN" | "TEACHER" | "STUDENT";

export interface RoleSession {
  role: UserRole;
  boardId: string;
  boardName: string;
  userName: string;
  assignedSubject?: string;
  assignedClass?: string;
  rollNumber?: string;
}

interface AuthRoleContextType {
  session: RoleSession;
  setRole: (role: UserRole, extra?: Partial<RoleSession>) => void;
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (open: boolean) => void;
  openLoginModal: () => void;
  closeLoginModal: () => void;
}

const DEFAULT_SESSION: RoleSession = {
  role: "TEACHER",
  boardId: "RGPV",
  boardName: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV, Bhopal)",
  userName: "Prof. Alok Tiwari",
  assignedSubject: "Cloud Computing & Distributed Systems (CS-702)",
  assignedClass: "B.Tech CSE - Sem 7",
};

const AuthRoleContext = createContext<AuthRoleContextType | undefined>(undefined);

export function AuthRoleProvider({ children }: { children: React.ReactNode }) {
  const [session, setSessionState] = useState<RoleSession>(DEFAULT_SESSION);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("parikshak_role_session");
      if (saved) {
        setSessionState(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Could not parse saved role session:", e);
    }
  }, []);

  const setRole = (newRole: UserRole, extra?: Partial<RoleSession>) => {
    let baseUserName = "Prof. Alok Tiwari";
    if (newRole === "BOARD_ADMIN") {
      baseUserName = "Controller of Examinations (RGPV Bhopal)";
    } else if (newRole === "STUDENT") {
      baseUserName = "Priya Patel (Roll: 0101CS211045)";
    }

    const updated: RoleSession = {
      ...session,
      role: newRole,
      userName: extra?.userName || baseUserName,
      ...extra,
    };

    setSessionState(updated);
    try {
      localStorage.setItem("parikshak_role_session", JSON.stringify(updated));
    } catch (e) {
      console.warn("Could not save role session:", e);
    }
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  return (
    <AuthRoleContext.Provider
      value={{
        session,
        setRole,
        isLoginModalOpen,
        setIsLoginModalOpen,
        openLoginModal,
        closeLoginModal,
      }}
    >
      {children}
    </AuthRoleContext.Provider>
  );
}

export function useAuthRole() {
  const ctx = useContext(AuthRoleContext);
  if (!ctx) {
    throw new Error("useAuthRole must be used within an AuthRoleProvider");
  }
  return ctx;
}
