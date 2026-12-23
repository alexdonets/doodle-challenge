package com.doodle.challenge.experiment;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.util.ArrayList;
import java.util.List;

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

	@Test
	void countsEachVisitorOnce() {
		String visitor = newVisitors(Version.A, 1).getFirst();

		service.track(visitor, Event.SEEN);
		service.track(visitor, Event.SEEN);
		service.track(visitor, Event.CLICKED);
		service.track(visitor, Event.CLICKED);

		assertThat(service.results().get(Version.A)).isEqualTo(new VersionResults(1, 1, 1.0));
	}

	@Test
	void calculatesTheClickRateOfEachVersion() {
		List<String> visitorsInA = newVisitors(Version.A, 4);
		List<String> visitorsInB = newVisitors(Version.B, 2);
		visitorsInA.forEach(visitor -> service.track(visitor, Event.SEEN));
		visitorsInB.forEach(visitor -> service.track(visitor, Event.SEEN));

		service.track(visitorsInA.getFirst(), Event.CLICKED);
		service.track(visitorsInB.getFirst(), Event.CLICKED);

		assertThat(service.results()).containsEntry(Version.A, new VersionResults(4, 1, 0.25))
			.containsEntry(Version.B, new VersionResults(2, 1, 0.5));
	}

	@Test
	void clickAlsoCountsAsSeen() {
		String visitor = newVisitors(Version.B, 1).getFirst();

		service.track(visitor, Event.CLICKED);

		assertThat(service.results().get(Version.B)).isEqualTo(new VersionResults(1, 1, 1.0));
	}

	@Test
	void resultsAreZeroWithoutVisitors() {
		assertThat(service.results()).containsEntry(Version.A, new VersionResults(0, 0, 0))
			.containsEntry(Version.B, new VersionResults(0, 0, 0));
	}

	@Test
	void rejectsEventsFromUnknownVisitors() {
		assertThatThrownBy(() -> service.track("unknown", Event.CLICKED)).isInstanceOf(UnknownVisitorException.class);

		assertThat(service.results()).containsEntry(Version.A, new VersionResults(0, 0, 0))
			.containsEntry(Version.B, new VersionResults(0, 0, 0));
	}

	// Adds visitors until enough of them got the wanted version
	private List<String> newVisitors(Version version, int count) {
		List<String> visitors = new ArrayList<>();
		for (int i = 0; visitors.size() < count; i++) {
			// Stops the loop if nobody gets the version
			assertThat(i).as("visitors tried to get %d in %s", count, version).isLessThan(1_000);
			String visitor = version + "-" + i;
			if (service.versionFor(visitor) == version) {
				visitors.add(visitor);
			}
		}
		return visitors;
	}

}
