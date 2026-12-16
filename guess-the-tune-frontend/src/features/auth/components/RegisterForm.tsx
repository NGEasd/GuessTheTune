import styles from "./AuthForm.module.css";

export function RegisterForm() {
  return (
    <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
      <div className={styles.field}>
        <label htmlFor="register-username">Username</label>

        <input
          id="register-username"
          name="username"
          type="text"
          placeholder="Choose a username"
          autoComplete="username"
          aria-describedby="username-hint"
          minLength={3}
          maxLength={24}
          pattern="[a-zA-Z0-9_\-]+"
          required
        />

        <p id="username-hint" className={styles.hint}>
          3–24 characters. Letters, numbers, underscores and hyphens.
        </p>
      </div>

      <div className={styles.field}>
        <label htmlFor="register-password">Password</label>

        <input
          id="register-password"
          name="password"
          type="password"
          placeholder="Create a password"
          autoComplete="new-password"
          aria-describedby="password-hint"
          minLength={15}
          maxLength={128}
          required
        />

        <p id="password-hint" className={styles.hint}>
          Use at least 15 characters. A long passphrase works too.
        </p>
      </div>

      <div className={styles.field}>
        <label htmlFor="confirm-password">Confirm password</label>

        <input
          id="confirm-password"
          name="confirmPassword"
          type="password"
          placeholder="Repeat your password"
          autoComplete="new-password"
          minLength={15}
          maxLength={128}
          required
        />
      </div>

      <button type="submit" className={styles.submitButton}>
        Create account
      </button>
    </form>
  );
}
