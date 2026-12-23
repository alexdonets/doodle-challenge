package com.doodle.challenge.experiment;

import java.util.EnumMap;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

import org.springframework.stereotype.Service;

// Keeps the experiment in memory
@Service
public class ExperimentService {

	private final Map<String, Version> versions = new HashMap<>();

	// Use Set to avoid duplicate counts
	private final Set<String> seen = new HashSet<>();

	private final Set<String> clicked = new HashSet<>();

	// Picks a random version for a new visitor and returns the same one from then on.
	public synchronized Version versionFor(String visitorId) {
		return versions.computeIfAbsent(visitorId, id -> Math.random() < 0.5 ? Version.A : Version.B);
	}

	public synchronized void track(String visitorId, Event event) {
		if (!versions.containsKey(visitorId)) {
			throw new UnknownVisitorException();
		}
		// A click also counts as seen, in case the SEEN request got lost
		seen.add(visitorId);
		if (event == Event.CLICKED) {
			clicked.add(visitorId);
		}
	}

	public synchronized Map<Version, VersionResults> results() {
		Map<Version, VersionResults> results = new EnumMap<>(Version.class);
		for (Version version : Version.values()) {
			long seenCount = countVisitors(seen, version);
			long clickedCount = countVisitors(clicked, version);
			double clickRate = seenCount == 0 ? 0 : (double) clickedCount / seenCount;
			results.put(version, new VersionResults(seenCount, clickedCount, clickRate));
		}
		return results;
	}

	private long countVisitors(Set<String> visitorIds, Version version) {
		return visitorIds.stream().filter(id -> versions.get(id) == version).count();
	}

}
