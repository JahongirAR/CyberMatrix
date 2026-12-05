package uz.cybermatrix.api;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import uz.cybermatrix.content.LearningContentService;
import uz.cybermatrix.content.LearningContentService.Algorithm;
import uz.cybermatrix.content.LearningContentService.AlgorithmGroup;
import uz.cybermatrix.content.LearningContentService.Challenge;
import uz.cybermatrix.content.LearningContentService.SubmissionResult;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {
        "http://localhost:5173", "http://127.0.0.1:5173",
        "http://localhost:4173", "http://127.0.0.1:4173"
})
public class CyberMatrixController {
    private final LearningContentService contentService;

    public CyberMatrixController(LearningContentService contentService) {
        this.contentService = contentService;
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "UP", "service", "ShifrLab API");
    }

    @GetMapping("/algorithms")
    public List<Algorithm> algorithms() {
        return contentService.getAlgorithms();
    }

    @GetMapping("/algorithm-groups")
    public List<AlgorithmGroup> algorithmGroups() {
        return contentService.getAlgorithmGroups();
    }

    @GetMapping("/algorithms/{id}")
    public Algorithm algorithm(@PathVariable String id) {
        return contentService.findAlgorithm(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/challenges")
    public List<Challenge> challenges() {
        return contentService.getChallenges();
    }

    @GetMapping("/challenges/{id}")
    public Challenge challenge(@PathVariable String id) {
        return contentService.findChallenge(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping("/challenges/{id}/submissions")
    public ResponseEntity<?> submit(@PathVariable String id, @RequestBody(required = false) SubmissionRequest request) {
        if (request == null || request.answer() == null || request.answer().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Javob bo‘sh bo‘lmasin."));
        }
        if (request.answer().length() > 256) {
            return ResponseEntity.badRequest().body(Map.of("error", "Javob 256 belgidan oshmasin."));
        }
        SubmissionResult result = contentService.submit(id, request.answer())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        return ResponseEntity.ok(result);
    }

    public record SubmissionRequest(String answer) { }
}
