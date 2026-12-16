import styles from "./Header.module.css";

type AuthStatus = "loading" | "guest" | "authenticated";

interface HeaderProps {
  authStatus: AuthStatus;
}

export function Header({ authStatus }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <span className={styles.brandName}>GuessTheTune</span>
        </div>

        <nav className={styles.navigation} aria-label="Main navigation">
          {authStatus === "guest" && (
            <>
              <button className={styles.navButton}>Home</button>

              <button className={styles.navButton}>Rules</button>

              <button className={styles.outlineButton}>Sign in</button>
            </>
          )}

          {authStatus === "authenticated" && (
            <>
              <button className={styles.navButton}>Home</button>

              <button className={styles.navButton}>Friends</button>

              <button className={styles.primaryButton}>Play</button>

              <button className={styles.profileButton}>Profile</button>
            </>
          )}

          {authStatus === "loading" && (
            <div
              className={styles.loadingContainer}
              role="status"
              aria-label="Loading session"
            >
              <div className={styles.skeleton} />
              <div className={styles.skeleton} />
              <div className={styles.skeletonButton} />
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
