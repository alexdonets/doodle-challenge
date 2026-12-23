package com.doodle.challenge.experiment;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class ExperimentServiceTests {

	private final ExperimentService service = new ExperimentService();

	@Test
	void visitorAlwaysGetsTheSameVersion() {
		Version first = service.versionFor("visitor");

		// Repeated 100 times, because a single match could be luck
		for (int i = 0; i < 100; i++) {
			assertThat(service.versionFor("visitor")).isEqualTo(first);
		}
	}

	@Test
	void splitsVisitorsAboutEvenly() {
		int visitorsInA = 0;
		for (int i = 0; i < 10_000; i++) {
			if (service.versionFor("visitor-" + i) == Version.A) {
				visitorsInA++;
			}
		}

		// Mean: 10,000 * 0.5 = 5,000
		// Standard deviation: sqrt(10,000 * 0.5 * 0.5) = 50
		// Range: mean +/- 6 standard deviations (6 * 50 = 300), so a fair split practically never fails
		assertThat(visitorsInA).isBetween(4_700, 5_300);
	}

}
