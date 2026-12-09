import { API_URL } from "./config";

type AuthResponse = {
  token?: string;
  message?: string;
};

type AuthData = {
  email: string;
  password: string;
};

async function authRequest(
  endpoint: string,
  data: AuthData,
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/auth/${endpoint}`, {
    method: "POST",
    // Если сервер ответит ошибкой формата, попробуйте убрать headers:
    // учебные API Skypro иногда не принимают Content-Type.
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  let result: AuthResponse = {};
  try {
    result = await response.json();
  } catch {
    // пустой или не JSON-ответ — разберёмся по статусу ниже
  }

  if (!response.ok) {
    throw new Error(result.message || "Ошибка авторизации");
  }

  return result;
}

export function registerUser(data: AuthData): Promise<AuthResponse> {
  return authRequest("register", data);
}

export function loginUser(data: AuthData): Promise<AuthResponse> {
  return authRequest("login", data);
}
