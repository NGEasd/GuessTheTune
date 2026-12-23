import {
    CheckCircle,
    Flame,
    MessageSquare
} from "lucide-react";


import styles from "./GuessFeed.module.css";
import type { GuessFeedEntry } from "../../GameTypes";

type GuessFeedProps = {
    guesses: GuessFeedEntry[];
};

export function GuessFeed({
    guesses
}: GuessFeedProps) {

    if (guesses.length === 0) {
        return (
            <div className={styles.emptyState}>
                <MessageSquare
                    size={24}
                    aria-hidden="true"
                />

                <span>No guesses yet.</span>
            </div>
        );
    }

    return (
        <ul
            className={styles.feed}
            aria-live="polite"
            aria-relevant="additions"
        >
            {guesses.map(guess => (
                <li
                    key={guess.id}
                    className={
                        `${styles.item} ${
                            styles[guess.type]
                        }`
                    }
                >
                    <span className={styles.username}>
                        {guess.username}
                    </span>

                    {guess.type === "guess" && (
                        <span className={styles.message}>
                            {guess.text}
                        </span>
                    )}

                    {guess.type === "close" && (
                        <div className={styles.feedback}>
                            <Flame
                                size={16}
                                aria-hidden="true"
                            />

                            <span>So close!</span>
                        </div>
                    )}

                    {guess.type === "correct" && (
                        <div className={styles.feedback}>
                            <CheckCircle
                                size={16}
                                aria-hidden="true"
                            />

                            <span>Guessed correctly!</span>
                        </div>
                    )}
                </li>
            ))}
        </ul>
    );
}