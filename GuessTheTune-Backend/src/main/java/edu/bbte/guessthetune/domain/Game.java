package edu.bbte.guessthetune.domain;

import edu.bbte.guessthetune.account.User;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

public class Game {
    private UUID uuid;
    private String roomCode;
    private GameType gameType;
    private GameStatus status;
    private int maxRounds;
    private int currentRoundNumber;
    private List<GameParticipant> participants;
    private Round currentRound;

    public Game(String roomCode, GameType gameType, int maxRounds, User host) {
        this.uuid = UUID.randomUUID();
        this.roomCode = roomCode;
        this.gameType = gameType;
        this.maxRounds = maxRounds;
        this.status = GameStatus.LOBBY;
        this.currentRoundNumber = 0;
        this.participants = new ArrayList<>();
        this.participants.add(new GameParticipant(ParticipantRole.HOST));
    }

    public void submitTrack(UUID useruuid, Music music){

    }

    public void startGuessing(UUID hostuuid){

    }

    public void submitGuess(UUID useruuid, String answer) {

    }

    public void advanceTrack() {

    }

    public void finish() {

    }
}
