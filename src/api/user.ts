import { API_URL } from "./config";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: string,
  token: string,
  init: { method?: string; body?: unknown } = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method: init.method ?? "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      // Если сервер ответит ошибкой формата, уберите Content-Type
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  });

  let data: { message?: string } = {};
  try {
    data = await response.json();
  } catch {
    // ответ без тела
  }

  if (!response.ok) {
    throw new ApiError(data.message || "Ошибка запроса", response.status);
  }

  return data as T;
}

// GET /users/me — id курсов, которые добавил пользователь
export async function getSelectedCourses(token: string): Promise<string[]> {
  const me = await request<{ selectedCourses?: string[] }>("/users/me", token);
  return me.selectedCourses ?? [];
}

// POST /users/me/courses
export function addCourse(token: string, courseId: string) {
  return request<{ message: string }>("/users/me/courses", token, {
    method: "POST",
    body: { courseId },
  });
}

// DELETE /users/me/courses/[courseId]
export function removeCourse(token: string, courseId: string) {
  return request<{ message: string }>(
    `/users/me/courses/${encodeURIComponent(courseId)}`,
    token,
    { method: "DELETE" },
  );
}
