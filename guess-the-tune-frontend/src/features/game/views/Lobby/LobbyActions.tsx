import { ArrowRight, Hourglass } from "lucide-react";

import styles from "./LobbyView.module.css";
import type { PlayerRole } from "../../GameTypes";

type LobbyActionsProps = {
    role: PlayerRole;
    canStart: boolean;
    onStart: () => void;
    onLeave: () => void;
};

export function LobbyActions({
    role,
    canStart,
    onStart,
    onLeave
}: LobbyActionsProps) {
    if (role === "host") {
        return (
            <div className={styles.hostActions}>
                <button
                    type="button"
                    className={styles.secondaryButton}
                    onClick={onLeave}
                >
                    Leave room
                </button>

                <div className={styles.startAction}>
                    <button
                        type="button"
                        className={styles.primaryButton}
                        disabled={!canStart}
                        onClick={onStart}
                    >
                        Start match

                        <ArrowRight
                            size={18}
                            aria-hidden="true"
                        />
                    </button>

                    {!canStart && (
                        <span className={styles.actionHint}>
                            At least 2 players are required.
                        </span>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className={styles.playerActions}>
            <div className={styles.waitingNotice} role="status">
                <Hourglass
                    size={20}
                    aria-hidden="true"
                />

                <span>
                    Waiting for the host to start the match...
                </span>
            </div>

            <button
                type="button"
                className={styles.secondaryButton}
                onClick={onLeave}
            >
                Leave room
            </button>
        </div>
    );
}