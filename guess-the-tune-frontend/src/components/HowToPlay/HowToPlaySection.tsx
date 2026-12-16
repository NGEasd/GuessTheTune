import cardStyles from "../../styles/FracturedCard.module.css";
import styles from "./HowToPlaySection.module.css";

export function HowToPlaySection() {
  return (
    <section
      id="how-to-play"
      className={styles.section}
      aria-labelledby="how-to-play-title"
    >
      <div className={styles.sectionHeading}>
        <h2 id="how-to-play-title">How to play</h2>

        <p>
          Create a room, invite your friends, and put your music knowledge to
          the test.
        </p>
      </div>

      {/* Authentication requirement */}

      <aside className={styles.notice}>
        <span className={styles.noticeIcon} aria-hidden="true">
          !
        </span>

        <div>
          <h3>Before you start</h3>

          <p>You need to be signed in to create or join a matchroom.</p>
        </div>
      </aside>

      {/* Matchroom setup */}

      <section className={styles.chapter}>
        <div className={styles.chapterHeading}>
          <span className={styles.eyebrow}>01 - Get started</span>

          <h3>Your room. Your rules.</h3>

          <p>Host your own match or join your friends.</p>
        </div>

        <div className={styles.roomGrid}>
          {/* Create matchroom */}

          <article className={`${styles.card} ${cardStyles.fracturedCard}`}>
            <span className={styles.cardLabel}>Host - Create Matchroom</span>

            <div className={styles.codePreview}>
              <span className={styles.previewLabel}>Example room code</span>

              <strong className={styles.roomCode}>X7K9P2</strong>
            </div>

            <ol className={styles.steps}>
              <li>Create a matchroom.</li>

              <li>Receive your unique room code.</li>

              <li>Share the code with your friends.</li>

              <li>Configure your match settings.</li>

              <li>Start the match when everyone has joined.</li>
            </ol>
          </article>

          {/* Join matchroom */}

          <article className={`${styles.card} ${cardStyles.fracturedCard}`}>
            <span className={styles.cardLabel}>Player - Join Matchroom</span>

            <div className={styles.codePreview}>
              <span className={styles.previewLabel}>Enter room code</span>

              <span className={styles.emptyCode} aria-hidden="true">
                — — — — — —
              </span>
            </div>

            <ol className={styles.steps}>
              <li>Get the room code from your friend.</li>

              <li>Search for the matchroom using the code.</li>

              <li>Join the matchroom.</li>

              <li>Wait for the host to start the game.</li>
            </ol>
          </article>
        </div>
      </section>

      {/* Gameplay */}

      <section className={styles.chapter}>
        <div className={styles.chapterHeading}>
          <span className={styles.eyebrow}>02 - The game</span>

          <h3>Every round counts.</h3>

          <p>Pick your music, guess the answers, and climb the leaderboard.</p>
        </div>

        <div className={styles.gameplayGrid}>
          {/* Pick a song */}

          <article className={`${styles.card} ${cardStyles.fracturedCard}`}>
            <span className={styles.stepLabel}>Step 01</span>

            <h4 className={styles.gameplayTitle}>Pick your song</h4>

            <p className={styles.gameplayDescription}>
              Search for a song that the other players will have to guess.
            </p>

            <div className={styles.gameplayVisual}>
              <div className={styles.musicPreview} aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <p className={styles.reward}>
              The more players guess your song, the more points you earn.
            </p>
          </article>

          {/* Guess songs */}

          <article className={`${styles.card} ${cardStyles.fracturedCard}`}>
            <span className={styles.stepLabel}>Step 02</span>

            <h4 className={styles.gameplayTitle}>Guess the tune</h4>

            <p className={styles.gameplayDescription}>
              Guess your friend's song in a hangman-style challenge.
            </p>

            <div className={styles.gameplayVisual}>
              <div
                className={styles.letters}
                aria-label="Example word with partially revealed letters"
              >
                <span>M</span>
                <span>_</span>
                <span>S</span>
                <span>_</span>
                <span>C</span>
              </div>
            </div>

            <p>
              The answer length is displayed, and letters are revealed over time
              as hints.
            </p>

            <p className={styles.reward}>
              The faster you guess, the more points you earn.
            </p>
          </article>

          {/* Winning condition */}

          <article className={`${styles.card} ${cardStyles.fracturedCard}`}>
            <span className={styles.stepLabel}>Step 03</span>
            <h4 className={styles.gameplayTitle}>Win the match</h4>

            <p className={styles.gameplayDescription}>
              Collect points throughout every round.
            </p>

            <div className={styles.podium} aria-hidden="true">
              <div className={styles.secondPlace}>2</div>

              <div className={styles.firstPlace}>1</div>

              <div className={styles.thirdPlace}>3</div>
            </div>

            <p className={styles.reward}>
              Finish with the highest total score and become the music champion.
            </p>
          </article>
        </div>
      </section>

      {/* Call to action */}

      <section className={styles.cta}>
        <span className={styles.eyebrow}>Your next challenge</span>

        <h3>Think you know music?</h3>

        <p>Prove it. Challenge your friends.</p>

        <button type="button" className={styles.primaryButton}>
          Let's play
        </button>
      </section>
    </section>
  );
}
