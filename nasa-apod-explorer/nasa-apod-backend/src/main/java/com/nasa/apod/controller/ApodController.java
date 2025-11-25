package com.nasa.apod.controller;

import com.nasa.apod.service.ApodService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/apod")
@CrossOrigin(origins = "http://localhost:5173") // allow frontend
public class ApodController {

    private final ApodService apodService;

    public ApodController(ApodService apodService) {
        this.apodService = apodService;
    }

    // Today's APOD
    @GetMapping("/today")
    public String getTodayApod() {
        return apodService.getTodayApod();
    }

    // Recent APODs
    @GetMapping("/recent")
    public String getRecentApod() {
        return apodService.getRecentApod();
    }

    // Search APOD by specific date (YYYY-MM-DD)
    @GetMapping
    public String getApodByDate(@RequestParam String date) {
        return apodService.getApodByDate(date);
    }
}
