import { useId, useState } from "react";
import type { SubmitEvent } from "react";

import {
    ArrowRight,
    CheckCircle,
    Circle,
    Music,
    Search
} from "lucide-react";

import { mockSongs } from "./songs.mock";

import styles from "./SongSelectionView.module.css";
import type { Song } from "../../GameTypes";

type SongSelectionViewProps = {
    onConfirm: (song: Song) => void;
};

const MIN_SEARCH_LENGTH = 3;
const MAX_RESULTS = 10;

export function SongSelectionView({
    onConfirm
}: SongSelectionViewProps) {

    const [query, setQuery] = useState("");
    const [selectedSongId, setSelectedSongId] =
        useState<string | null>(null);

    const searchId = useId();
    const radioGroupName = useId();

    const normalizedQuery = query.trim().toLowerCase();

    const canSearch =
        normalizedQuery.length >= MIN_SEARCH_LENGTH;

    const results = canSearch
        ? mockSongs
            .filter(song => {
                const searchableText =
                    `${song.title} ${song.artist}`.toLowerCase();

                return searchableText.includes(normalizedQuery);
            })
            .slice(0, MAX_RESULTS)
        : [];

    const selectedSong = results.find(
        song => song.id === selectedSongId
    );

    function handleQueryChange(value: string) {
        setQuery(value);
        setSelectedSongId(null);
    }

    function handleSubmit(
        event: SubmitEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (selectedSong) {
            onConfirm(selectedSong);
        }
    }

    return (
        <form
            className={styles.form}
            onSubmit={handleSubmit}
        >
            <div className={styles.searchField}>
                <label htmlFor={searchId}>
                    Search by title or artist
                </label>

                <div className={styles.searchInputWrapper}>
                    <Search
                        size={20}
                        aria-hidden="true"
                        className={styles.searchIcon}
                    />

                    <input
                        id={searchId}
                        type="search"
                        className={styles.searchInput}
                        placeholder="Search songs..."
                        value={query}
                        autoComplete="off"
                        onChange={event =>
                            handleQueryChange(event.target.value)
                        }
                    />
                </div>
            </div>

            <div
                className={styles.resultStatus}
                role="status"
            >
                {!canSearch
                    ? "Enter at least 3 characters to search."
                    : `${results.length} ${
                        results.length === 1
                            ? "result"
                            : "results"
                    }`
                }
            </div>

            {canSearch && results.length === 0 && (
                <div className={styles.emptyState}>
                    <Search
                        size={30}
                        aria-hidden="true"
                    />

                    <span>No songs found.</span>
                </div>
            )}

            {results.length > 0 && (
                <fieldset className={styles.results}>
                    <legend className={styles.visuallyHidden}>
                        Select a song
                    </legend>

                    {results.map(song => {
                        const isSelected =
                            song.id === selectedSongId;

                        return (
                            <label
                                key={song.id}
                                className={
                                    `${styles.result} ${
                                        isSelected
                                            ? styles.selected
                                            : ""
                                    }`
                                }
                            >
                                <input
                                    type="radio"
                                    name={radioGroupName}
                                    value={song.id}
                                    checked={isSelected}
                                    onChange={() =>
                                        setSelectedSongId(song.id)
                                    }
                                    className={styles.radioInput}
                                />

                                <Music
                                    size={22}
                                    className={styles.musicIcon}
                                    aria-hidden="true"
                                />

                                <div className={styles.songInfo}>
                                    <span className={styles.songTitle}>
                                        {song.title}
                                    </span>

                                    <span className={styles.artist}>
                                        {song.artist}
                                    </span>
                                </div>

                                <span className={styles.selectionIcon}>
                                    {isSelected ? (
                                        <CheckCircle
                                            size={22}
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <Circle
                                            size={22}
                                            aria-hidden="true"
                                        />
                                    )}
                                </span>
                            </label>
                        );
                    })}
                </fieldset>
            )}

            <footer className={styles.actions}>
                <button
                    type="submit"
                    className={styles.primaryButton}
                    disabled={!selectedSong}
                >
                    Confirm selection

                    <ArrowRight
                        size={18}
                        aria-hidden="true"
                    />
                </button>
            </footer>
        </form>
    );
}