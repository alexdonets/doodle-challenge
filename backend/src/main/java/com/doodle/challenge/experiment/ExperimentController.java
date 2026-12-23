package com.doodle.challenge.experiment;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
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

	public record VersionResponse(Version version) {
	}

}
