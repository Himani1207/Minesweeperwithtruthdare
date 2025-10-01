package com.example.demo.Controller;

import com.example.demo.Entity.Challenge;
import com.example.demo.Entity.Response;
import com.example.demo.Service.ChallengeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/challenge")
@CrossOrigin(origins = "*")
public class ChallengeController {

    @Autowired
    private ChallengeService challengeService;   // <-- now injected properly

    // Match frontend: /challenge/random/{type}
    @GetMapping("/{type}")
    public ResponseEntity<?> getRandomChallenge(@PathVariable String type) {
        Challenge challenge = challengeService.getRandomChallenge(type);
        if (challenge == null) {
            return ResponseEntity.badRequest().body("No challenges found for type: " + type);
        }
        return ResponseEntity.ok(challenge);
    }

    @PostMapping("/response")
    public ResponseEntity<Response> saveResponse(@RequestBody Response response) {
        Response saved = challengeService.saveResponse(response);
        return ResponseEntity.ok(saved);
    }
    public ResponseEntity<String> submitProof(@RequestParam String playerId) {
    // Mark that this player completed dare with proof
    return ResponseEntity.ok("Proof submitted!");
}
}


