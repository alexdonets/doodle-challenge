package com.doodle.challenge.experiment;

// clickRate is clicked / seen, from 0 to 1
public record VersionResults(long seen, long clicked, double clickRate) {
}
