package edu.bbte.guessthetune.domain;

public class GameParticipant {
    private ParticipantRole role;
    private int currentScore;

    public GameParticipant(ParticipantRole role, int currentScore) {
        this.role = role;
        this.currentScore = currentScore;
    }

    public GameParticipant(ParticipantRole role) {
        this.role = role;
    }
}
