package edu.bbte.guessthetune.domain;

import java.util.List;

public class TrackSubmission {
    private int playbackOrder;
    private List<Guess> guesses;

    public TrackSubmission(int playbackOrder, List<Guess> guesses) {
        this.playbackOrder = playbackOrder;
        this.guesses = guesses;
    }
}
