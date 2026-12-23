import styles from "./GuessingView.module.css";

const barHeights = [
    12, 24, 38, 22, 56, 38,
    72, 48, 86, 60, 34, 76,
    90, 46, 72, 38, 56, 28,
    42, 24, 12
];

export function MusicWaveform() {
    return (
        <div className={styles.musicVisual}>
            <div
                className={styles.waveform}
                aria-hidden="true"
            >
                {barHeights.map((height, index) => (
                    <span
                        key={index}
                        className={styles.waveBar}
                        style={{
                            height: `${height}px`,
                            animationDelay: `${index * -0.07}s`
                        }}
                    />
                ))}
            </div>

            <span className={styles.musicLabel}>
                Listen to the song
            </span>
        </div>
    );
}