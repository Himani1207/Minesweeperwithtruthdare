package com.example.demo.Controller;

import org.springframework.web.bind.annotation.*;

import com.example.demo.Repository.ScoreService;

@RestController
@RequestMapping("/game")
public class GameController {

    private final ScoreService scoreService = new ScoreService();

    @GetMapping("/start")
    public String startGame() {
        scoreService.startGame();
        return "Game started. Score: " + scoreService.getScore();
    }

    @PostMapping("/openSafeCell")
    public String openSafeCell() {
        scoreService.openSafeCell();
        return "Safe cell opened. Score: " + scoreService.getScore();
    }

    @PostMapping("/correctFlag")
    public String correctFlag() {
        scoreService.correctFlag();
        return "Correct flag placed. Score: " + scoreService.getScore();
    }

    @PostMapping("/wrongFlag")
    public String wrongFlag() {
        scoreService.wrongFlag();
        return "Wrong flag placed. Score: " + scoreService.getScore();
    }

    @PostMapping("/hitMine")
    public String hitMine() {
        scoreService.hitMine();
        return "Mine hit! Score: " + scoreService.getScore();
    }

    @PostMapping("/winGame")
    public String winGame() {
        scoreService.winGame();
        return "You won! Final Score: " + scoreService.getScore();
    }

    @GetMapping("/score")
    public String getScore() {
        return "Current Score: " + scoreService.getScore();
    }
}
