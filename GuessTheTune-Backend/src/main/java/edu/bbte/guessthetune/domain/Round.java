package edu.bbte.guessthetune.domain;

import java.util.List;

public class Round {
    private int number;
    private List<TrackSubmission> submissions;
    private int currentSubmissionIndex;

    public Round(List<TrackSubmission> submissions, int number, int currentSubmissionIndex) {
        this.submissions = submissions;
        this.number = number;
        this.currentSubmissionIndex = currentSubmissionIndex;
    }

    public void addSubmission(TrackSubmission submission){

    }

    public void randomizePlaybackOrder(){

    }

    public void playNext(){

    }
}
