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