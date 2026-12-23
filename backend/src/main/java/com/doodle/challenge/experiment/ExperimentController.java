package com.doodle.challenge.experiment;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class ExperimentController {

	private final ExperimentService experimentService;

	public ExperimentController(ExperimentService experimentService) {
		this.experimentService = experimentService;
	}

	@GetMapping("/api/experiment-version")
	public VersionResponse getVersion(@RequestParam String visitorId) {
		if (visitorId.isBlank()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "visitorId is required");
		}
		return new VersionResponse(experimentService.versionFor(visitorId));
	}

	@PostMapping("/api/track")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void track(@RequestBody TrackRequest request) {
		if (request.visitorId() == null || request.visitorId().isBlank() || request.event() == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "visitorId and event are required");
		}
		experimentService.track(request.visitorId(), request.event());
	}

	@GetMapping("/api/experiment-results")
	public Map<Version, VersionResults> getResults() {
		return experimentService.results();
	}

	public record VersionResponse(Version version) {
	}

	public record TrackRequest(String visitorId, Event event) {
	}

}
