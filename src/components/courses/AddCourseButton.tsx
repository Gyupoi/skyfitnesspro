"use client";

import { useState } from "react";
import styles from "./AddCourseButton.module.css";
import { useCourses } from "@/components/providers/CoursesProvider";
import { openAuth } from "@/lib/token";

// Кнопка на странице курса: войти → добавить → удалить
export default function AddCourseButton({ courseId }: { courseId: string }) {
  const { isLoggedIn, isAdded, busyId, add, remove } = useCourses();
  const [error, setError] = useState("");

  const added = isAdded(courseId);
  const busy = busyId === courseId;

  async function handleClick() {
    if (!isLoggedIn) {
      openAuth();
      return;
    }

    setError("");
    try {
      if (added) {
        await remove(courseId);
      } else {
        await add(courseId);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Что-то пошло не так");
    }
  }

  const label = busy
    ? "Подождите..."
    : !isLoggedIn
      ? "Войдите, чтобы добавить курс"
      : added
        ? "Удалить курс"
        : "Добавить курс";

  return (
    <div className={styles.wrapper}>
      <button
        className={`${styles.button} ${added && isLoggedIn ? styles.outline : ""}`}
        type="button"
        disabled={busy}
        onClick={handleClick}
      >
        {label}
      </button>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
