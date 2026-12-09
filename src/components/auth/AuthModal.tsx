"use client";

import { FormEvent, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { loginUser, registerUser } from "@/api/auth";
import {
  getToken,
  removeToken,
  saveToken,
  subscribeOpenAuth,
  subscribeToken,
} from "@/lib/token";
import styles from "./AuthModal.module.css";

type AuthMode = "login" | "register";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // На сервере токена нет, в браузере читаем из localStorage
  const token = useSyncExternalStore(subscribeToken, getToken, () => null);

  // Окно можно открыть снаружи, например кнопкой «Добавить курс»
  useEffect(
    () =>
      subscribeOpenAuth(() => {
        setMode("login");
        setIsOpen(true);
      }),
    [],
  );

  const isLogin = mode === "login";

  function close() {
    setIsOpen(false);
    setError("");
    setPassword("");
    setRepeatPassword("");
  }

  function switchMode() {
    setMode(isLogin ? "register" : "login");
    setError("");
    setPassword("");
    setRepeatPassword("");
  }

  function validate(): string {
    if (!EMAIL_RE.test(email.trim())) return "Введите корректную эл. почту";
    if (!isLogin) {
      // Требования API к паролю при регистрации
      if (password.length < 6) {
        return "Пароль должен содержать не менее 6 символов";
      }
      if ((password.match(/[^\p{L}\p{N}\s]/gu) ?? []).length < 2) {
        return "Пароль должен содержать не менее 2 спецсимволов";
      }
      if (!/\p{Lu}/u.test(password)) {
        return "Пароль должен содержать хотя бы одну заглавную букву";
      }
    } else if (!password) {
      return "Введите пароль";
    }
    if (!isLogin && password !== repeatPassword) return "Пароли не совпадают";
    return "";
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const data = { email: email.trim(), password };

      if (!isLogin) {
        await registerUser(data);
      }

      // После регистрации сразу входим, чтобы получить токен
      const result = await loginUser(data);

      if (!result.token) {
        throw new Error("Сервер не вернул токен");
      }

      saveToken(result.token);
      close();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Что-то пошло не так");
    } finally {
      setIsLoading(false);
    }
  }

  if (token) {
    return (
      <button className={styles.trigger} type="button" onClick={removeToken}>
        Выйти
      </button>
    );
  }

  if (!isOpen) {
    return (
      <button
        className={styles.trigger}
        type="button"
        onClick={() => setIsOpen(true)}
      >
        Войти
      </button>
    );
  }

  return (
    <div className={styles.overlay} onClick={close}>
      <section
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={isLogin ? "Вход" : "Регистрация"}
      >
        <Image
          className={styles.logo}
          src="/images/logo.svg"
          alt="SkyFitnessPro"
          width={220}
          height={35}
          priority
        />

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.fields}>
            <input
              type="email"
              placeholder="Эл. почта"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Пароль"
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {!isLogin && (
              <input
                type="password"
                placeholder="Повторите пароль"
                autoComplete="new-password"
                value={repeatPassword}
                onChange={(e) => setRepeatPassword(e.target.value)}
                required
              />
            )}
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              className={styles.primary}
              type="submit"
              disabled={isLoading}
            >
              {isLoading
                ? "Подождите..."
                : isLogin
                  ? "Войти"
                  : "Зарегистрироваться"}
            </button>

            <button
              className={styles.secondary}
              type="button"
              onClick={switchMode}
              disabled={isLoading}
            >
              {isLogin ? "Зарегистрироваться" : "Войти"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
