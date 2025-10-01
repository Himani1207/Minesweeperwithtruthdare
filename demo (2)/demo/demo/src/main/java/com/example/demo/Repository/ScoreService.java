package com.example.demo.Repository;

import org.springframework.stereotype.Service;
@Service
public class ScoreService {

    private int score;
    private boolean gameOver;

    public ScoreService() {
        this.score = 0;
        this.gameOver = false;
    }

    public void startGame() {
        this.score = 0;
        this.gameOver = false;
    }

    public void openSafeCell() {
        if (!gameOver) score += 10;
    }

    public void openMultipleSafeCells(int count) {
        if (!gameOver) score += count;
    }

    public void correctFlag() {
        if (!gameOver) score += 20;
    }

    public void wrongFlag() {
        if (!gameOver) score -= 10;
    }

    public void timePenalty() {
        if (!gameOver) score -= 1;
    }

    public void hitMine() {
        this.score = 0;
        this.gameOver = true;
    }

    public void winGame() {
        if (!gameOver) {
            score += 100;
            gameOver = true;
        }
    }

    public int getScore() {
        return score;
    }
}
