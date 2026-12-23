package com.doodle.challenge.experiment;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

// Happens when the server restarts after the visitor loaded the page
@ResponseStatus(HttpStatus.NOT_FOUND)
public class UnknownVisitorException extends RuntimeException {
}
