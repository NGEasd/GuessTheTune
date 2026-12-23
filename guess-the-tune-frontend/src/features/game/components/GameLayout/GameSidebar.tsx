import { Scoreboard } from "../Scoreboard/Scoreboard";

import styles from "./GameLayout.module.css";
import cardStyles from "../../../../styles/FracturedCard.module.css";
import type { GuessFeedEntry, Player } from "../../GameTypes";
import { GuessFeed } from "../GuessFeed/GuessFeed";

type GameSidebarProps = {
    players: Player[];
    currentPlayerId: string;
    guesses: GuessFeedEntry[];
};

export function GameSidebar({
    players,
    currentPlayerId,
    guesses
}: GameSidebarProps) {

    const sortedPlayers = [...players].sort(
        (a, b) => b.score - a.score
    );

    return (
        <aside className={styles.sidebar}>

            <section
                className={
                    `${cardStyles.fracturedCard} ${styles.sidePanel}`
                }
            >
                <h2 className={styles.panelTitle}>
                    Scoreboard
                </h2>

                <div className={styles.panelBody}>
                    <Scoreboard
                        players={sortedPlayers}
                        currentPlayerId={currentPlayerId}
                    />
                </div>
            </section>

            <section
                className={
                    `${cardStyles.fracturedCard} ${styles.sidePanel}`
                }
            >
                <h2 className={styles.panelTitle}>
                    Guesses
                </h2>

                <div className={styles.panelBody}>
                    <GuessFeed guesses={guesses} />
                </div>
            </section>
        </aside>
    );
}