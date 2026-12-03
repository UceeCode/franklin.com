"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useCallback, useContext, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import type { Role } from "@/data/portfolio";
import { readRole, serverRole, subscribeRole, writeRole } from "@/lib/role";

type PortfolioState = {
  role: Role;
  setRole: (role: Role) => void;
  skillFilter: string | null;
  setSkillFilter: (skill: string | null) => void;
  openProjectId: string | null;
  openProject: (id: string) => void;
  closeProject: () => void;
};

const PortfolioContext = createContext<PortfolioState | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const role = useSyncExternalStore(subscribeRole, readRole, serverRole);
  const [skillFilter, setSkillFilter] = useState<string | null>(null);
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openProject = useCallback((id: string) => {
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpenProjectId(id);
  }, []);

  const closeProject = useCallback(() => {
    setOpenProjectId(null);
    // Wait a frame so the modal has released focus before restoring it.
    requestAnimationFrame(() => returnFocus.current?.focus({ preventScroll: true }));
  }, []);

  const value = useMemo<PortfolioState>(
    () => ({ role, setRole: writeRole, skillFilter, setSkillFilter, openProjectId, openProject, closeProject }),
    [role, skillFilter, openProjectId, openProject, closeProject],
  );

  return (
    <PortfolioContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return ctx;
}
