"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { addCourse, ApiError, getSelectedCourses, removeCourse } from "@/api/user";
import { getToken, removeToken, subscribeToken } from "@/lib/token";

type Loaded = { token: string; ids: string[] };

type CoursesContextValue = {
  isLoggedIn: boolean;
  isAdded: (courseId: string) => boolean;
  busyId: string | null;
  add: (courseId: string) => Promise<void>;
  remove: (courseId: string) => Promise<void>;
};

const CoursesContext = createContext<CoursesContextValue | null>(null);

export function CoursesProvider({ children }: { children: ReactNode }) {
  const token = useSyncExternalStore(subscribeToken, getToken, () => null);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Один запрос на всё приложение: какие курсы уже добавил пользователь
  useEffect(() => {
    if (!token) return;
    let cancelled = false;

    getSelectedCourses(token)
      .then((ids) => {
        if (!cancelled) setLoaded({ token, ids });
      })
      .catch((error) => {
        // Токен просрочен (живёт 7 дней) — выходим из аккаунта
        if (!cancelled && error instanceof ApiError && error.status === 401) {
          removeToken();
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const ids = useMemo(
    () => (token && loaded?.token === token ? loaded.ids : []),
    [token, loaded],
  );

  const add = useCallback(
    async (courseId: string) => {
      if (!token) throw new Error("Войдите, чтобы добавить курс");
      setBusyId(courseId);
      try {
        await addCourse(token, courseId);
        setLoaded({ token, ids: Array.from(new Set([...ids, courseId])) });
      } finally {
        setBusyId(null);
      }
    },
    [token, ids],
  );

  const remove = useCallback(
    async (courseId: string) => {
      if (!token) throw new Error("Войдите в аккаунт");
      setBusyId(courseId);
      try {
        await removeCourse(token, courseId);
        setLoaded({ token, ids: ids.filter((id) => id !== courseId) });
      } finally {
        setBusyId(null);
      }
    },
    [token, ids],
  );

  const value = useMemo<CoursesContextValue>(
    () => ({
      isLoggedIn: Boolean(token),
      isAdded: (courseId) => ids.includes(courseId),
      busyId,
      add,
      remove,
    }),
    [token, ids, busyId, add, remove],
  );

  return (
    <CoursesContext.Provider value={value}>{children}</CoursesContext.Provider>
  );
}

export function useCourses() {
  const context = useContext(CoursesContext);
  if (!context) {
    throw new Error("useCourses нужно вызывать внутри CoursesProvider");
  }
  return context;
}
