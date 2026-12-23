import { useState } from "react";


import { Scoreboard } from "../../components/Scoreboard/Scoreboard";

import { RoomCode } from "./RoomCode";
import { MatchSettingsSummary } from "./MatchSettingsSummary";
import { LobbyActions } from "./LobbyActions";

import styles from "./LobbyView.module.css";
import cardStyles from "../../../../styles/FracturedCard.module.css";
import type { MatchSettings, Player } from "../../GameTypes";
import { ConfirmDialog } from "../../../../components/ConfirmDIalog/ConfirmDialog";

type LobbyViewProps = {
    roomCode: string;
    settings: MatchSettings;
    players: Player[];
    currentPlayerId: string;
    onKickPlayer: (playerId: string) => void;
    onStart: () => void;
    onLeave: () => void;
};

export function LobbyView({
    roomCode,
    settings,
    players,
    currentPlayerId,
    onKickPlayer,
    onStart,
    onLeave
}: LobbyViewProps) {
    const [kickPlayerId, setKickPlayerId] =
        useState<string | null>(null);

    const currentPlayer = players.find(
        (player) => player.id === currentPlayerId
    );

    const playerToKick = players.find(
        (player) => player.id === kickPlayerId
    );

    const isHost = currentPlayer?.role === "host";

    const canStart = players.length >= 2;

    function handleKickConfirm() {
        if (
            isHost &&
            playerToKick &&
            playerToKick.id !== currentPlayerId &&
            playerToKick.role !== "host"
        ) {
            onKickPlayer(playerToKick.id);
        }

        setKickPlayerId(null);
    }

    if (!currentPlayer) {
        return (
            <p role="status">
                You are not in this matchroom.
            </p>
        );
    }

    return (
        <section className={styles.lobby}>
            <header className={styles.lobbyHeader}>
                <div className={styles.heading}>
                    <h1>Game Lobby</h1>

                    <p>
                        {players.length}{" "}
                        {players.length === 1 ? "player" : "players"}
                        {" "}connected
                    </p>
                </div>

                <RoomCode code={roomCode} />
            </header>

            <hr className={styles.divider} />

            <section
                className={`${cardStyles.fracturedCard} ${styles.panel}`}
            >
                <MatchSettingsSummary settings={settings} />
            </section>

            <section
                className={`${cardStyles.fracturedCard} ${styles.panel}`}
            >
                <h2 className={styles.panelTitle}>
                    Players &amp; scores
                </h2>

                <Scoreboard
                    players={players}
                    currentPlayerId={currentPlayerId}
                    onKickPlayer={
                        isHost ? setKickPlayerId : undefined
                    }
                />
            </section>

            <LobbyActions
                role={currentPlayer.role}
                canStart={canStart}
                onStart={onStart}
                onLeave={onLeave}
            />

            {isHost &&
                playerToKick &&
                playerToKick.role !== "host" &&
                playerToKick.id !== currentPlayerId && (
                    <ConfirmDialog
                        title="Kick player?"
                        message={
                            `Are you sure you want to remove ` +
                            `${playerToKick.username} from the matchroom?`
                        }
                        confirmLabel="Kick player"
                        onConfirm={handleKickConfirm}
                        onCancel={() => setKickPlayerId(null)}
                    />
                )}
        </section>
    );
}