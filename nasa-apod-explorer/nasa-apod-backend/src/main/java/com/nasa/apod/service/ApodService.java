package com.nasa.apod.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ApodService {

    private final String API_KEY = "GTqgRtSPyYVHZ0O2TbVNCMd7Tn8P1QNKEgFhdc3z";  // replace with your own NASA API key
    private final String BASE_URL = "https://api.nasa.gov/planetary/apod";

    private final RestTemplate restTemplate = new RestTemplate();

    // Get today's APOD
    public String getTodayApod() {
        String url = BASE_URL + "?api_key=" + API_KEY;
        return restTemplate.getForObject(url, String.class);
    }

    // Get APOD by specific date
    public String getApodByDate(String date) {
        String url = BASE_URL + "?api_key=" + API_KEY + "&date=" + date;
        return restTemplate.getForObject(url, String.class);
    }

    // Get recent APODs (count = 10)
    public String getRecentApod() {
        String url = BASE_URL + "?api_key=" + API_KEY + "&count=10";
        return restTemplate.getForObject(url, String.class);
    }
}
	