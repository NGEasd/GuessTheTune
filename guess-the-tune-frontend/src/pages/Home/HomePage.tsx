import { HowToPlaySection } from "../../components/HowToPlay/HowToPlaySection";
import styles from "./HomePage.module.css";

export function HomePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title}>
          Listen. Guess. <span className={styles.accent}>Win.</span>
        </h1>

        <p className={styles.description}>
          Challenge your friends and find out who really knows their music.
        </p>
      </section>

      <hr className={styles.divider} />

      <HowToPlaySection />
    </div>
  );
}
