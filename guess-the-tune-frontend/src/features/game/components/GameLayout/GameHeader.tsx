import styles from "./GameLayout.module.css";

export type GameHeaderProps = {
    title: string;
    currentRound: number;
    totalRounds: number;
    songOwner?: string;
    remainingSeconds: number;
    durationSeconds: number;
};

function formatTime(seconds: number): string {
    const safeSeconds = Math.max(0, Math.ceil(seconds));

    const minutes = Math.floor(safeSeconds / 60);
    const remaining = safeSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${
        String(remaining).padStart(2, "0")
    }`;
}

export function GameHeader({
    title,
    currentRound,
    totalRounds,
    songOwner,
    remainingSeconds,
    durationSeconds
}: GameHeaderProps) {

    const timePercentage = durationSeconds > 0
        ? Math.max(
            0,
            Math.min(
                100,
                (remainingSeconds / durationSeconds) * 100
            )
        )
        : 0;

    const isTimeLow = remainingSeconds <= 5;

    return (
        <>
            <header className={styles.header}>
                <div className={styles.heading}>
                    <h1>{title}</h1>

                    <p>
                        Round {currentRound} / {totalRounds}

                        {songOwner && (
                            <> · {songOwner}'s song</>
                        )}
                    </p>
                </div>

                <div className={styles.timer}>
                    <span className={styles.timerLabel}>
                        Time left
                    </span>

                    <span
                        className={
                            `${styles.timerValue} ${
                                isTimeLow
                                    ? styles.timerWarning
                                    : ""
                            }`
                        }
                    >
                        {formatTime(remainingSeconds)}
                    </span>
                </div>
            </header>

            <div
                className={styles.timeTrack}
                aria-hidden="true"
            >
                <div
                    className={
                        `${styles.timeFill} ${
                            isTimeLow
                                ? styles.timeFillWarning
                                : ""
                        }`
                    }
                    style={{
                        width: `${timePercentage}%`
                    }}
                />
            </div>
        </>
    );
}