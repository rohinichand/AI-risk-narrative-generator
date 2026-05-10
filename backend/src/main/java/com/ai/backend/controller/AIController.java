package com.ai.backend.controller;

import com.ai.backend.service.AIService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/ai")
    public Map<String, String> getAIResponse(@RequestBody Map<String, String> body) {

        String company = body.get("company");

        String response = aiService.getAIResponse(company);

        return Map.of(
                "description",
                response
        );
    }
}