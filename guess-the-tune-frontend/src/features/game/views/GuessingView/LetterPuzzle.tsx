
import type { GuessPuzzle } from "../../GameTypes";
import styles from "./GuessingView.module.css";

type LetterPuzzleProps = {
    puzzle: GuessPuzzle;
};

export function LetterPuzzle({
    puzzle
}: LetterPuzzleProps) {

    const label =
        puzzle.kind === "title"
            ? "Song title"
            : "Artist";

    const accessibleLetters = puzzle.words
        .map(word =>
            word.map(letter => letter ?? "blank").join(" ")
        )
        .join(", ");

    return (
        <div className={styles.puzzle}>

            <h2 className={styles.puzzleLabel}>
                {label}
            </h2>

            <div
                className={styles.words}
                role="img"
                aria-label={`${label}: ${accessibleLetters}`}
            >
                {puzzle.words.map((word, wordIndex) => (
                    <div
                        key={wordIndex}
                        className={styles.word}
                        aria-hidden="true"
                    >
                        {word.map((letter, letterIndex) => (
                            <span
                                key={letterIndex}
                                className={
                                    `${styles.letter} ${
                                        letter !== null
                                            ? styles.revealed
                                            : ""
                                    }`
                                }
                            >
                                {letter ?? "_"}
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}