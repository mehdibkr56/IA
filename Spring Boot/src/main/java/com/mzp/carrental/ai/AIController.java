package com.mzp.carrental.ai;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @GetMapping("/ai-test")
    public String testAI() {
        Integer carId = aiService.getRecommendedCarId();
        return "Recommended Car ID: " + carId;
    }
}
