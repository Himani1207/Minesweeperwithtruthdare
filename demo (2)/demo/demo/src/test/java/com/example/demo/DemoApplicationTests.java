// package com.example.demo;

// import org.junit.jupiter.api.Test;
// import org.springframework.boot.test.context.SpringBootTest;

// @SpringBootTest
// class MinesweeperApplicationTests {

//     @Test
//     void contextLoads() {
//         // This test ensures the Spring application context loads successfully
//     }
// }
package com.example.demo;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Disabled;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class MinesweeperApplicationTests {

    @Test
    @Disabled("Disabled until the real database is configured and running")
    void contextLoads() {
        // This test ensures the Spring application context loads successfully
    }
}
