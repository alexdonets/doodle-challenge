package com.doodle.challenge.poll;

// Only the fields we need are kept, everything else is dropped.
public record Poll(String id, String title, long initiated) {
}
