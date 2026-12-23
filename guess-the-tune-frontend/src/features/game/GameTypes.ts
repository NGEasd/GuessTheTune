export type GamePhase =
    | "room-selection"
    | "lobby"
    | "song-selection"
    | "guessing"
    | "round-result"
    | "match-result";

export type PlayerRole = "host" | "player";

export type GuessMode = "title" | "artist" | "both";

export interface MatchSettings {
    rounds: number;
    guessMode: GuessMode;
}

export interface Player {
    id: string;
    username: string;
    role: PlayerRole;
    score: number;
}

export interface Song {
    id: string;
    title: string;
    artist: string;
}

export interface GuessPuzzle {
    kind: "title" | "artist";
    words: (string | null)[][];
}

export type GuessFeedEntry =
    | {
        id: string;
        username: string;
        type: "guess";
        text: string;
    }
    | {
        id: string;
        username: string;
        type: "close";
    }
    | {
        id: string;
        username: string;
        type: "correct";
    };