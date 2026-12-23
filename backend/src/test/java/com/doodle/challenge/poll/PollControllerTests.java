package com.doodle.challenge.poll;

import static org.hamcrest.Matchers.containsInAnyOrder;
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
class PollControllerTests {

	@Autowired
	MockMvc mockMvc;

	@Test
	void returnsAllPolls() throws Exception {
		mockMvc.perform(get("/api/polls"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.length()").value(36));
	}

	@Test
	void returnsOnlyIdTitleAndInitiated() throws Exception {
		mockMvc.perform(get("/api/polls"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$[0].keys()", containsInAnyOrder("id", "title", "initiated")));
	}

}
