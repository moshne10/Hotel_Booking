package com.catalinmosneg.hotelbookingapp.exception;

public class ResourceNotFoundException extends RuntimeException{
   public ResourceNotFoundException(String message){
       super(message);
   }
}
