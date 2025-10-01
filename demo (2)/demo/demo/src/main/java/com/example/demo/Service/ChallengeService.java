package com.example.demo.Service;

import com.example.demo.Entity.Challenge;
import com.example.demo.Entity.Response;
import com.example.demo.Repository.ChallengeRepository;  // ✅ use the real repo

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
//import java.util.Optional;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class ChallengeService {

    private  ChallengeRepository challengeRepository;

    @PersistenceContext
    private EntityManager entityManager;

    private final Random random = new Random();

 public Challenge getRandomChallenge(String type) {
    List<Challenge> challenges = challengeRepository.findByType(type.toLowerCase());
    if (challenges.isEmpty()) return null;

    int idx = random.nextInt(challenges.size());
    System.out.println("Picked challenge index: " + idx + " / size: " + challenges.size());
    return challenges.get(idx);
}



    public Response saveResponse(Response response) {
        entityManager.persist(response);
        return response;
    }
}


