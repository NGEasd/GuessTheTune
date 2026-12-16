import styles from "./AuthForm.module.css";

export function LoginForm() {
  return (
    <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
      <div className={styles.field}>
        <label htmlFor="login-username">Username</label>

        <input
          id="login-username"
          name="username"
          type="text"
          placeholder="Enter your username"
          autoComplete="username"
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="login-password">Password</label>

        <input
          id="login-password"
          name="password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          required
        />
      </div>

      <button type="submit" className={styles.submitButton}>
        Sign in
      </button>
    </form>
  );
}
