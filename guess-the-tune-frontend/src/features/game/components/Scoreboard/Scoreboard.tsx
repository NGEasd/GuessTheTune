import type { Player } from "../../GameTypes";
import { PlayerRow } from "./PlayerRow";

import styles from "./Scoreboard.module.css";

type ScoreboardProps = {
    players: Player[];
    currentPlayerId: string;
    onKickPlayer?: (playerId: string) => void;
};

export function Scoreboard({
    players,
    currentPlayerId,
    onKickPlayer
}: ScoreboardProps) {
    return (
        <table
            className={styles.table}
            aria-label="Players and scores"
        >
            <colgroup>
                <col />
                <col className={styles.actionColumn} />
                <col className={styles.scoreColumn} />
            </colgroup>

            <thead>
                <tr>
                    <th scope="col">Player</th>

                    <th scope="col">
                        <span className={styles.visuallyHidden}>
                            Actions
                        </span>
                    </th>

                    <th scope="col" className={styles.score}>
                        Score
                    </th>
                </tr>
            </thead>

            <tbody>
                {players.map((player) => (
                    <PlayerRow
                        key={player.id}
                        player={player}
                        isCurrentPlayer={
                            player.id === currentPlayerId
                        }
                        onKickPlayer={onKickPlayer}
                    />
                ))}
            </tbody>
        </table>
    );
}