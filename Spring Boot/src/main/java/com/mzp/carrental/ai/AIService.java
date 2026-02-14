package com.mzp.carrental.ai;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class AIService {

    public Integer getRecommendedCarId() {

        String url = "http://127.0.0.1:8000/recommend";

        RestTemplate restTemplate = new RestTemplate();

        Map<String, Object> requestBody = Map.of(
                "user_id", 999,
                "budget", 500,
                "city", "Tanger",
                "category", "SUV",
                "passengers", 5,
                "days", 3,
                "rating", 4
        );

        Map response = restTemplate.postForObject(url, requestBody, Map.class);

        return (Integer) response.get("recommended_car_id");
    }
}
