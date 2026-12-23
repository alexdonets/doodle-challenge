package com.doodle.challenge.poll;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PollController {

	private final PollService pollService;

	public PollController(PollService pollService) {
		this.pollService = pollService;
	}

	@GetMapping("/api/polls")
	public List<Poll> listPolls() {
		return pollService.listNewestFirst();
	}

}
