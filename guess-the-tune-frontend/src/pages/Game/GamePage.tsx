import { useState } from "react";

import { GameLayout } from "../../features/game/components/GameLayout/GameLayout";

import { GuessingView } from "../../features/game/views/GuessingView/GuessingView";
import type { GamePhase, GuessFeedEntry, GuessPuzzle, Player, Song } from "../../features/game/GameTypes";
import { SongSelectionView } from "../../features/game/views/Songs/SongSelectionView";


const mockPlayers: Player[] = [
    {
        id: "1",
        username: "Norbi",
        role: "host",
        score: 450
    },
    {
        id: "2",
        username: "Alex",
        role: "player",
        score: 320
    },
    {
        id: "3",
        username: "David",
        role: "player",
        score: 290
    },
    {
        id: "4",
        username: "Peter",
        role: "player",
        score: 380
    }
];

const mockPuzzles: GuessPuzzle[] = [
    {
        kind: "title",
        words: [
            ["B", null, null, null, "D", null, null, "G"],
            ["L", null, "G", null, null, "S"]
        ]
    },
    {
        kind: "artist",
        words: [
            ["T", null, "E"],
            ["W", null, null, null, "N", "D"]
        ]
    }
];

const mockGuesses: GuessFeedEntry[] = [
    {
        id: "guess-1",
        username: "Peter",
        type: "correct"
    },
    {
        id: "guess-2",
        username: "Alex",
        type: "close"
    },
    {
        id: "guess-3",
        username: "Alex",
        type: "guess",
        text: "Shape of You"
    }
];

export function GamePage() {

    const [phase, setPhase] = useState<
        Extract<GamePhase, "song-selection" | "guessing">
    >("song-selection");

    const [guesses, setGuesses] =
        useState<GuessFeedEntry[]>(mockGuesses);

    const isSelectingSong =
        phase === "song-selection";

    function handleSongConfirm(song: Song) {
        console.log("Selected song:", song);

        setPhase("guessing");
    }

    function handleGuess(guess: string) {

        const normalizedGuess =
            guess.trim().toLowerCase();

        const id = crypto.randomUUID();

        let entry: GuessFeedEntry;

        // Mock answer validation for testing.

        if (
            normalizedGuess === "blinding lights the weeknd"
        ) {
            entry = {
                id,
                username: "Norbi",
                type: "correct"
            };
        } else if (
            normalizedGuess === "blinding lights" ||
            normalizedGuess === "blinding light" ||
            normalizedGuess === "the weeknd"
        ) {
            entry = {
                id,
                username: "Norbi",
                type: "close"
            };
        } else {
            entry = {
                id,
                username: "Norbi",
                type: "guess",
                text: guess
            };
        }

        setGuesses(previous => [
            entry,
            ...previous
        ]);
    }

    return (
        <GameLayout
            header={{
                title: isSelectingSong
                    ? "Choose a song"
                    : "Guess the tune",

                currentRound: 2,
                totalRounds: 5,

                songOwner: isSelectingSong
                    ? undefined
                    : "David",

                remainingSeconds: isSelectingSong
                    ? 45
                    : 23,

                durationSeconds: isSelectingSong
                    ? 60
                    : 30
            }}
            players={mockPlayers}
            currentPlayerId="1"
            guesses={guesses}
        >
            {phase === "song-selection" && (
                <SongSelectionView
                    onConfirm={handleSongConfirm}
                />
            )}

            {phase === "guessing" && (
                <GuessingView
                    puzzles={mockPuzzles}
                    canGuess={true}
                    onGuess={handleGuess}
                />
            )}
        </GameLayout>
    );
}