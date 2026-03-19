package com.catalinmosneg.hotelbookingapp.exception;

public class InternalServerException extends RuntimeException {
    public InternalServerException(String errorUpdatingRoom) {
        super(errorUpdatingRoom);
    }
}
