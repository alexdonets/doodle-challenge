package com.doodle.challenge.experiment;

import static org.hamcrest.Matchers.oneOf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class ExperimentControllerTests {

	@Autowired
	MockMvc mockMvc;

	@Test
	void returnsAVersion() throws Exception {
		mockMvc.perform(get("/api/experiment-version").param("visitorId", "new-visitor"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.version").value(oneOf("A", "B")));
	}

	@Test
	void versionNeedsAVisitorId() throws Exception {
		mockMvc.perform(get("/api/experiment-version")).andExpect(status().isBadRequest());
		mockMvc.perform(get("/api/experiment-version").param("visitorId", "")).andExpect(status().isBadRequest());
	}

}
