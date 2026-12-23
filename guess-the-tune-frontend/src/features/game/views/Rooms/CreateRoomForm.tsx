import { useState } from "react";
import styles from "./RoomForm.module.css";
import type { GuessMode } from "../../GameTypes";

interface GuessModeOption {
    value: GuessMode;
    label: string;
}

const guessModes: readonly GuessModeOption[] = [
    { value: "title", label: "Song title" },
    { value: "artist", label: "Artist" },
    { value: "both", label: "Title & artist" }
];

interface CreateRoomFormProps {
    className?: string;
}

export function CreateRoomForm({
    className = ""}: CreateRoomFormProps) {
    const [rounds, setRounds] = useState(5);
    const [modeIndex, setModeIndex] = useState(0);

    const selectedMode = guessModes[modeIndex] ?? guessModes[0];

    function changeMode(direction: -1 | 1) {
        setModeIndex(previous => (previous + direction + guessModes.length) % guessModes.length);
    }

    return (
        <form
            className={`${styles.form} ${className}`}
            onSubmit={(event) => event.preventDefault()}
        >
            <div className={styles.heading}>
                <h2>Create Matchroom</h2>

                <p>
                    Set up a match and invite your friends.
                </p>
            </div>

            <div className={styles.settingsGrid}>

                {/* Number of rounds */}

                <div className={styles.field}>
                    <span
                        id="rounds-label"
                        className={styles.fieldLabel}
                    >
                        Rounds
                    </span>

                    <div
                        className={styles.selector}
                        role="group"
                        aria-labelledby="rounds-label"
                    >
                        <button
                            type="button"
                            className={styles.selectorButton}
                            aria-label="Decrease number of rounds"
                            disabled={rounds <= 1}
                            onClick={() =>
                                setRounds(previous =>
                                    Math.max(1, previous - 1)
                                )
                            }
                        >
                            −
                        </button>

                        <span
                            className={styles.selectorValue}
                            aria-live="polite"
                        >
                            {rounds}
                        </span>

                        <button
                            type="button"
                            className={styles.selectorButton}
                            aria-label="Increase number of rounds"
                            onClick={() =>
                                setRounds(previous => previous + 1)
                            }
                        >
                            +
                        </button>
                    </div>

                    <input
                        type="hidden"
                        name="rounds"
                        value={rounds}
                    />
                </div>

                {/* Guessing mode */}

                <div className={styles.field}>
                    <span
                        id="guess-mode-label"
                        className={styles.fieldLabel}
                    >
                        Guessing mode
                    </span>

                    <div
                        className={styles.selector}
                        role="group"
                        aria-labelledby="guess-mode-label"
                    >
                        <button
                            type="button"
                            className={styles.selectorButton}
                            aria-label="Previous guessing mode"
                            onClick={() => changeMode(-1)}
                        >
                            ‹
                        </button>

                        <span
                            className={styles.selectorValue}
                            aria-live="polite"
                        >
                            {selectedMode.label}
                        </span>

                        <button
                            type="button"
                            className={styles.selectorButton}
                            aria-label="Next guessing mode"
                            onClick={() => changeMode(1)}
                        >
                            ›
                        </button>
                    </div>

                    <input
                        type="hidden"
                        name="guessMode"
                        value={selectedMode.value}
                    />
                </div>
            </div>

            <button
                type="submit"
                className={styles.primaryButton}
            >
                Create Matchroom
            </button>
        </form>
    );
}