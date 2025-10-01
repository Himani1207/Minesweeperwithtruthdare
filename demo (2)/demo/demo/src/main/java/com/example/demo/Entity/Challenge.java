package com.example.demo.Entity;


import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "challenges")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Challenge {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "TEXT")  
    private String content;

    @Column(length = 255)
    private String type;
}

