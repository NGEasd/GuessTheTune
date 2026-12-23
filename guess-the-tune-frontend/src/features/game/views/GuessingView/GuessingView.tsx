import { useState } from "react";
import type { SubmitEvent } from "react";

import { ArrowRight } from "lucide-react";

import { MusicWaveform } from "./MusicWaveform";
import { LetterPuzzle } from "./LetterPuzzle";

import styles from "./GuessingView.module.css";
import type { GuessPuzzle } from "../../GameTypes";

type GuessingViewProps = {
    puzzles: GuessPuzzle[];
    canGuess: boolean;
    onGuess: (guess: string) => void;
};

export function GuessingView({
    puzzles,
    canGuess,
    onGuess
}: GuessingViewProps) {

    const [guess, setGuess] = useState("");

    const normalizedGuess = guess.trim();

    const canSubmit =
        canGuess &&
        normalizedGuess.length > 0;

    function handleSubmit(
        event: SubmitEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (!canSubmit) {
            return;
        }

        onGuess(normalizedGuess);
        setGuess("");
    }

    return (
        <section className={styles.view}>

            <div className={styles.playArea}>

                <MusicWaveform />

                <div className={styles.puzzles}>
                    {puzzles.map(puzzle => (
                        <LetterPuzzle
                            key={puzzle.kind}
                            puzzle={puzzle}
                        />
                    ))}
                </div>
            </div>

            <form
                className={styles.guessForm}
                onSubmit={handleSubmit}
            >
                <input
                    type="text"
                    className={styles.guessInput}
                    placeholder="Enter your guess..."
                    aria-label="Your guess"
                    value={guess}
                    onChange={event =>
                        setGuess(event.target.value)
                    }
                    autoComplete="off"
                    maxLength={100}
                    disabled={!canGuess}
                />

                <button
                    type="submit"
                    className={styles.primaryButton}
                    disabled={!canSubmit}
                >
                    Guess

                    <ArrowRight
                        size={18}
                        aria-hidden="true"
                    />
                </button>
            </form>
        </section>
    );
}