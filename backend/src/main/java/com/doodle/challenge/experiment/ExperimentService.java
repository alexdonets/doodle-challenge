package com.doodle.challenge.experiment;

import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;

// Keeps the experiment in memory
@Service
public class ExperimentService {

	private final Map<String, Version> versions = new HashMap<>();

	// Picks a random version for a new visitor and returns the same one from then on.
	public synchronized Version versionFor(String visitorId) {
		return versions.computeIfAbsent(visitorId, id -> Math.random() < 0.5 ? Version.A : Version.B);
	}

}
