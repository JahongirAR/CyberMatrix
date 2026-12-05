package uz.cybermatrix.api;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000"})
public class CyberMatrixController {
    private final List<LearningModule> modules = List.of(
            new LearningModule("password-basics", "Parol xavfsizligi", "Kuchli parol va ko‘p bosqichli tasdiqlash asoslari.", "Boshlang‘ich", 4, "IDENTITY"),
            new LearningModule("phishing-awareness", "Fishingni aniqlash", "Shubhali xabarlarni xavfsiz aniqlash va xabar berish.", "Boshlang‘ich", 6, "AWARENESS"),
            new LearningModule("secure-updates", "Xavfsiz yangilanishlar", "Dastur va qurilmalarni yangilab turish nega muhim.", "O‘rta", 5, "HARDENING"),
            new LearningModule("incident-response", "Hodisalarga javob", "Himoyaviy hodisa haqida xabar berishning asosiy qadamlari.", "O‘rta", 8, "RESPONSE")
    );

    private final List<SecurityIncident> incidents = List.of(
            new SecurityIncident("EVT-1042", "Yangilanish tekshiruvi", "LOW", "Yopildi", "Bugun, 09:42"),
            new SecurityIncident("EVT-1041", "Fishing bo‘yicha o‘quv eslatmasi", "INFO", "Ko‘rib chiqildi", "Bugun, 08:15"),
            new SecurityIncident("EVT-1040", "Zaxira nusxa holati", "INFO", "Yaxshi", "Kecha, 17:30")
    );

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "UP", "service", "CyberMatrix API");
    }

    @GetMapping("/dashboard")
    public Map<String, Object> dashboard() {
        return Map.of(
                "securityScore", 86,
                "activeModules", modules.size(),
                "openIncidents", 0,
                "trainingProgress", 68,
                "updatedAt", Instant.now().toString()
        );
    }

    @GetMapping("/modules")
    public List<LearningModule> modules() {
        return modules;
    }

    @GetMapping("/incidents")
    public List<SecurityIncident> incidents() {
        return incidents;
    }

    /** Returns a fixed educational example; it never contacts a network or scans a host. */
    @PostMapping("/simulation")
    public SimulationResult simulate() {
        return new SimulationResult(
                "SIM-LOCAL-001",
                "Demo simulyatsiya yakunlandi. Hech qanday tashqi tizim tekshirilmadi.",
                List.of("Yangilanishlarni tekshirib turing", "Ko‘p bosqichli tasdiqlashni yoqing", "Shubhali xabarlarni tekshiring"),
                Instant.now().toString()
        );
    }

    public record LearningModule(String id, String title, String description, String level, int durationMinutes, String category) { }
    public record SecurityIncident(String id, String title, String severity, String status, String reportedAt) { }
    public record SimulationResult(String id, String message, List<String> recommendations, String completedAt) { }
}
