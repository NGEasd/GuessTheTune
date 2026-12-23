import type { GuessMode, MatchSettings } from "../../GameTypes";
import styles from "./LobbyView.module.css";

type MatchSettingsSummaryProps = {
    settings: MatchSettings;
};

const guessModeLabels: Record<GuessMode, string> = {
    title: "Song title",
    artist: "Artist",
    both: "Title & artist"
};

export function MatchSettingsSummary({
    settings
}: MatchSettingsSummaryProps) {
    return (
        <>
            <h2 className={styles.panelTitle}>
                Match settings
            </h2>

            <dl className={styles.settingsGrid}>
                <div className={styles.setting}>
                    <dt className={styles.settingLabel}>
                        Rounds
                    </dt>

                    <dd className={styles.settingValue}>
                        {settings.rounds}
                    </dd>
                </div>

                <div className={styles.setting}>
                    <dt className={styles.settingLabel}>
                        Guess mode
                    </dt>

                    <dd className={styles.settingValue}>
                        {guessModeLabels[settings.guessMode]}
                    </dd>
                </div>
            </dl>
        </>
    );
}