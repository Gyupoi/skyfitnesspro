"use client";

import styles from "./CourseCard.module.css";
import { useCourses } from "@/components/providers/CoursesProvider";
import { openAuth } from "@/lib/token";

// Кнопка «+» на карточке курса (плюс — добавить, минус — удалить)
export default function CourseCardAdd({
  courseId,
  title,
}: {
  courseId: string;
  title: string;
}) {
  const { isLoggedIn, isAdded, busyId, add, remove } = useCourses();
  const added = isAdded(courseId);

  async function handleClick() {
    if (!isLoggedIn) {
      openAuth();
      return;
    }

    try {
      if (added) {
        await remove(courseId);
      } else {
        await add(courseId);
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : "Что-то пошло не так");
    }
  }

  return (
    <button
      className={styles["course-card__add"]}
      type="button"
      disabled={busyId === courseId}
      onClick={handleClick}
      aria-label={`${added ? "Удалить" : "Добавить"} курс ${title}`}
    >
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          fill="white"
          d={
            added
              ? "M16 29.3333C23.3638 29.3333 29.3333 23.3638 29.3333 16C29.3333 8.63616 23.3638 2.66663 16 2.66663C8.63619 2.66663 2.66666 8.63616 2.66666 16C2.66666 23.3638 8.63619 29.3333 16 29.3333ZM9.33332 14.6666H22.6667V17.3333H9.33332V14.6666Z"
              : "M16 29.3333C23.3638 29.3333 29.3333 23.3638 29.3333 16C29.3333 8.63616 23.3638 2.66663 16 2.66663C8.63619 2.66663 2.66666 8.63616 2.66666 16C2.66666 23.3638 8.63619 29.3333 16 29.3333ZM14.6667 14.6666V9.33329H17.3333V14.6666H22.6667V17.3333H17.3333V22.6666H14.6667V17.3333H9.33332V14.6666H14.6667Z"
          }
        />
      </svg>
    </button>
  );
}
