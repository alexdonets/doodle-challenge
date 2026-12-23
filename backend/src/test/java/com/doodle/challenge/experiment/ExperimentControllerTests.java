package com.doodle.challenge.experiment;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

@SpringBootTest
@AutoConfigureMockMvc
class ExperimentControllerTests {

	@Autowired
	MockMvc mockMvc;

	// The only test that checks counts, because all tests share one running app
	@Test
	void recordsAVisitFromVersionToResults() throws Exception {
		String response = mockMvc.perform(get("/api/experiment-version").param("visitorId", "visitor"))
			.andExpect(status().isOk())
			.andReturn()
			.getResponse()
			.getContentAsString();
		String version = JsonPath.read(response, "$.version");
		String otherVersion = version.equals("A") ? "B" : "A";

		track("""
				{"visitorId": "visitor", "event": "SEEN"}
				""").andExpect(status().isNoContent());
		track("""
				{"visitorId": "visitor", "event": "CLICKED"}
				""").andExpect(status().isNoContent());

		mockMvc.perform(get("/api/experiment-results"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.%s.seen", version).value(1))
			.andExpect(jsonPath("$.%s.clicked", version).value(1))
			.andExpect(jsonPath("$.%s.clickRate", version).value(1.0))
			.andExpect(jsonPath("$.%s.seen", otherVersion).value(0))
			.andExpect(jsonPath("$.%s.clicked", otherVersion).value(0))
			.andExpect(jsonPath("$.%s.clickRate", otherVersion).value(0.0));
	}

	@Test
	void versionNeedsAVisitorId() throws Exception {
		mockMvc.perform(get("/api/experiment-version")).andExpect(status().isBadRequest());
		mockMvc.perform(get("/api/experiment-version").param("visitorId", "")).andExpect(status().isBadRequest());
	}

	@ParameterizedTest
	@ValueSource(strings = { """
			{"visitorId": "visitor", "event": "HOVERED"}
			""", """
			{"visitorId": "visitor"}
			""", """
			{"visitorId": " ", "event": "SEEN"}
			""", """
			{"event": "SEEN"}
			""" })
	void trackNeedsAVisitorIdAndAKnownEvent(String body) throws Exception {
		track(body).andExpect(status().isBadRequest());
	}

	@Test
	void trackDoesNotKnowVisitorsWithoutAVersion() throws Exception {
		track("""
				{"visitorId": "unknown", "event": "SEEN"}
				""").andExpect(status().isNotFound());
	}

	private ResultActions track(String body) throws Exception {
		return mockMvc.perform(post("/api/track").contentType(MediaType.APPLICATION_JSON).content(body));
	}

}
