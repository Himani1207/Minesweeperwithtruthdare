package com.example.demo.Controller;

import com.example.demo.Entity.Cell;
import com.example.demo.Repository.MinesweeperService;
import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/game")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class MinesweeperController {
    @Autowired
    private  MinesweeperService service;

    @PostMapping("/start")
    public String start(@RequestParam int rows, @RequestParam int cols, @RequestParam int mines) {
        service.startGame(rows, cols, mines);
        return "Game started!";
    }

    @GetMapping("/board")
    public Cell[][] getBoard() {
        return service.getBoard();
    }

    @PostMapping("/reveal")
public MinesweeperService.RevealResult reveal(@RequestParam int row, @RequestParam int col) {
    return service.reveal(row, col);
}

}
