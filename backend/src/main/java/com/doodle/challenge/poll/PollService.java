package com.doodle.challenge.poll;

import java.io.File;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import tools.jackson.databind.json.JsonMapper;

// Reads the file and sorts the polls by creation date, newest first. 
// The list is cached in memory for the lifetime of the service.
@Service
public class PollService {

	private final List<Poll> newestFirst;

	public PollService(JsonMapper jsonMapper, @Value("${polls.file}") String pollsFile) {
		Poll[] polls = jsonMapper.readValue(new File(pollsFile), Poll[].class);
		this.newestFirst = Arrays.stream(polls)
			.sorted(Comparator.comparingLong(Poll::initiated).reversed())
			.toList();
	}

	public List<Poll> listNewestFirst() {
		return newestFirst;
	}

}
