import { API_URL } from "./config";

export type Course = {
  _id: string;
  nameRU: string;
  nameEN: string;
  description: string;
  directions: string[];
  fitting: string[];
  difficulty: string;
  durationInDays: number;
  dailyDurationInMinutes: {
    from: number;
    to: number;
  };
  workouts: string[];
  order: number;
};

export async function getCourses(): Promise<Course[]> {
  const response = await fetch(`${API_URL}/courses`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Не удалось загрузить курсы");
  }

  return response.json();
}

// Один курс по id. Если курса нет (или сервер ответил ошибкой) — null.
export async function getCourse(id: string): Promise<Course | null> {
  const response = await fetch(`${API_URL}/courses/${encodeURIComponent(id)}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  return response.json();
}
