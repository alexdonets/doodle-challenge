package com.doodle.challenge.poll;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import tools.jackson.databind.json.JsonMapper;

class PollServiceTests {

	@TempDir
	Path tempDir;

	@Test
	void listsNewestPollFirst() throws IOException {
		PollService service = serviceWith("""
				[
				  {"id": "middle", "title": "Middle", "initiated": 2000},
				  {"id": "newest", "title": "Newest", "initiated": 3000},
				  {"id": "oldest", "title": "Oldest", "initiated": 1000}
				]
				""");

		assertThat(service.listNewestFirst()).extracting(Poll::id).containsExactly("newest", "middle", "oldest");
	}

	@Test
	void ignoresTheHiddenField() throws IOException {
		PollService service = serviceWith("""
				[
				  {"id": "hidden", "title": "Hidden", "initiated": 2000, "hidden": true},
				  {"id": "visible", "title": "Visible", "initiated": 1000}
				]
				""");

		assertThat(service.listNewestFirst()).extracting(Poll::id).containsExactly("hidden", "visible");
	}

	private PollService serviceWith(String json) throws IOException {
		Path file = Files.writeString(tempDir.resolve("polls.json"), json);
		return new PollService(JsonMapper.builder().build(), file.toString());
	}

}
