package com.example.demo.Repository;

import com.example.demo.Entity.Cell;
import org.springframework.stereotype.Service;

import java.util.Random;
import java.util.ArrayDeque;
import java.util.Queue;

@Service
public class MinesweeperService {

    public static class RevealResult {
        public final Cell cell;
        public final boolean hitMine;
        public final boolean won;

        public RevealResult(Cell cell, boolean hitMine, boolean won) {
            this.cell = cell;
            this.hitMine = hitMine;
            this.won = won;
        }
    }

    private Cell[][] board;
    private int rows;
    private int cols;
    private int mines;
    private int totalSafeCells;
    private int revealedSafeCount;
    private boolean gameWon;

    public void startGame(int rows, int cols, int mines) {
        this.rows = rows;
        this.cols = cols;
        this.mines = mines;
        this.board = new Cell[rows][cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                board[r][c] = new Cell();
            }
        }
        placeMines();
        calculateAdjacency();
        this.totalSafeCells = rows * cols - mines;
        this.revealedSafeCount = 0;
        this.gameWon = false;
    }

    private void placeMines() {
        Random rand = new Random();
        int placed = 0;
        while (placed < mines) {
            int r = rand.nextInt(rows);
            int c = rand.nextInt(cols);
            if (!board[r][c].isMine()) {
                board[r][c].setMine(true);
                placed++;
            }
        }
    }

    private void calculateAdjacency() {
        int[] dr = {-1,-1,-1,0,0,1,1,1};
        int[] dc = {-1,0,1,-1,1,-1,0,1};
        for (int r=0;r<rows;r++){
            for (int c=0;c<cols;c++){
                if (board[r][c].isMine()) continue;
                int count = 0;
                for (int i=0;i<8;i++){
                    int nr=r+dr[i], nc=c+dc[i];
                    if (nr>=0 && nr<rows && nc>=0 && nc<cols && board[nr][nc].isMine()) count++;
                }
                board[r][c].setAdjacentMines(count);
            }
        }
    }

    /**
     * Reveal cell (r,c).
     * If it's a mine, returns RevealResult with hitMine=true (game continues or handle externally).
     * If it's safe, reveals cell(s) (flood fill when 0 adjacent), updates revealedSafeCount and returns won flag if all safe revealed.
     */
    public RevealResult reveal(int r, int c) {
        if (!inBounds(r,c) || board[r][c].isRevealed() || board[r][c].isFlagged()) {
            return new RevealResult(board[r][c], false, gameWon);
        }

        board[r][c].setRevealed(true);

        if (board[r][c].isMine()) {
            // Mine hit — in your project you can trigger Truth/Dare UI but DO NOT mark this as win.
            return new RevealResult(board[r][c], true, gameWon);
        }

        // safe cell
        revealedSafeCount++;
        // if cell is zero, expand neighbors (iterative BFS to avoid recursion)
        if (board[r][c].getAdjacentMines() == 0) {
            bfsRevealZeros(r, c);
        }

        // Check win
        if (revealedSafeCount >= totalSafeCells) {
            gameWon = true;
        }
        return new RevealResult(board[r][c], false, gameWon);
    }

    private void bfsRevealZeros(int sr, int sc) {
        int[] dr = {-1,-1,-1,0,0,1,1,1};
        int[] dc = {-1,0,1,-1,1,-1,0,1};
        Queue<int[]> q = new ArrayDeque<>();
        q.add(new int[]{sr, sc});
        while (!q.isEmpty()) {
            int[] cur = q.remove();
            int r = cur[0], c = cur[1];
            for (int i=0;i<8;i++){
                int nr=r+dr[i], nc=c+dc[i];
                if (!inBounds(nr,nc)) continue;
                Cell neighbor = board[nr][nc];
                if (neighbor.isRevealed() || neighbor.isFlagged()) continue;
                neighbor.setRevealed(true);
                if (!neighbor.isMine()) {
                    revealedSafeCount++;
                    if (neighbor.getAdjacentMines() == 0) {
                        q.add(new int[]{nr,nc});
                    }
                }
            }
        }
    }

    public void toggleFlag(int r, int c) {
        if (!inBounds(r,c) || board[r][c].isRevealed()) return;
        board[r][c].setFlagged(!board[r][c].isFlagged());
    }

    public boolean isWon() {
        return gameWon;
    }

    public Cell[][] getBoard() {
        return board;
    }

    private boolean inBounds(int r, int c) {
        return r>=0 && r<rows && c>=0 && c<cols;
    }
}
