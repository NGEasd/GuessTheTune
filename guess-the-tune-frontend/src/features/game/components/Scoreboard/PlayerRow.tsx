import { Crown, UserMinus } from "lucide-react";
import styles from "./Scoreboard.module.css";
import type { Player } from "../../GameTypes";

type PlayerRowProps = {
    player: Player;
    isCurrentPlayer: boolean;
    onKickPlayer?: (playerId: string) => void;
};

export function PlayerRow({
    player,
    isCurrentPlayer,
    onKickPlayer
}: PlayerRowProps) {
    const canKick =
        onKickPlayer !== undefined &&
        !isCurrentPlayer &&
        player.role !== "host";

    return (
        <tr className={styles.playerRow}>
            <td>
                <div className={styles.player}>
                    <span
                        className={styles.avatar}
                        aria-hidden="true"
                    >
                        {player.username.charAt(0).toUpperCase()}
                    </span>

                    <div className={styles.playerIdentity}>
                        <span className={styles.username}>
                            {player.username}
                        </span>

                        {player.role === "host" && (
                            <span
                                className={styles.hostIcon}
                                title="Host"
                            >
                                <Crown
                                    size={17}
                                    aria-hidden="true"
                                />

                                <span className={styles.visuallyHidden}>
                                    Host
                                </span>
                            </span>
                        )}

                        {isCurrentPlayer && (
                            <span className={styles.currentPlayer}>
                                (You)
                            </span>
                        )}
                    </div>
                </div>
            </td>

            <td className={styles.actionCell}>
                {canKick && (
                    <button
                        type="button"
                        className={styles.kickButton}
                        title="Kick player"
                        aria-label={`Kick ${player.username}`}
                        onClick={() => onKickPlayer(player.id)}
                    >
                        <UserMinus
                            size={17}
                            aria-hidden="true"
                        />
                    </button>
                )}
            </td>

            <td className={styles.score}>
                {player.score}
            </td>
        </tr>
    );
}