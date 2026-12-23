import type { ReactNode } from "react";

import { GameHeader } from "./GameHeader";
import type { GameHeaderProps } from "./GameHeader";
import { GameSidebar } from "./GameSidebar";

import styles from "./GameLayout.module.css";
import cardStyles from "../../../../styles/FracturedCard.module.css";
import type { GuessFeedEntry, Player } from "../../GameTypes";

type GameLayoutProps = {
    header: GameHeaderProps;

    players: Player[];
    currentPlayerId: string;
    guesses: GuessFeedEntry[];

    children: ReactNode;
};

export function GameLayout({
    header,
    players,
    currentPlayerId,
    guesses,
    children
}: GameLayoutProps) {
    return (
        <section className={styles.section}>

            <GameHeader {...header} />

            <div className={styles.layout}>

                <div
                    className={
                        `${cardStyles.fracturedCard} ${styles.mainPanel}`
                    }
                >
                    {children}
                </div>

                <GameSidebar
                    players={players}
                    currentPlayerId={currentPlayerId}
                    guesses={guesses}
                />
            </div>
        </section>
    );
}