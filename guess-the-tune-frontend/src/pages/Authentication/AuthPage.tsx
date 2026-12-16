import { LoginForm } from "../../features/auth/components/LoginForm";
import { RegisterForm } from "../../features/auth/components/RegisterForm";

import type { AuthMode } from "../../features/auth/AuthTypes";

import cardStyles from "../../styles/FracturedCard.module.css";
import styles from "./AuthPage.module.css";

interface AuthPageProps {
  mode: AuthMode;
  onModeChange?: (mode: AuthMode) => void;
}

export function AuthPage({ mode, onModeChange }: AuthPageProps) {
  const isLogin = mode === "login";

  return (
    <div className={styles.page}>
      <section className={styles.content} aria-labelledby="auth-title">
        <div className={styles.heading}>
          <h1 id="auth-title">
            {isLogin ? "Welcome back." : "Join the challenge."}
          </h1>

          <p>
            {isLogin
              ? "Ready for another music battle?"
              : "Create an account and challenge your friends."}
          </p>
        </div>

        <div className={`${styles.authCard} ${cardStyles.fracturedCard}`}>
          <div className={styles.modeSelector}>
            <button
              type="button"
              className={`${styles.modeButton} ${isLogin ? styles.active : ""}`}
              aria-pressed={isLogin}
              onClick={() => onModeChange?.("login")}
            >
              Sign in
            </button>

            <button
              type="button"
              className={`${styles.modeButton} ${
                !isLogin ? styles.active : ""
              }`}
              aria-pressed={!isLogin}
              onClick={() => onModeChange?.("register")}
            >
              Register
            </button>
          </div>

          {isLogin ? <LoginForm /> : <RegisterForm />}
        </div>
      </section>
    </div>
  );
}
