package com.catalinmosneg.hotelbookingapp.service;


import com.catalinmosneg.hotelbookingapp.exception.InvalidBookingRequestException;
import com.catalinmosneg.hotelbookingapp.model.BookedRoom;
import com.catalinmosneg.hotelbookingapp.model.Room;
import com.catalinmosneg.hotelbookingapp.repository.BookedRoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@Service
@RequiredArgsConstructor


public class BookedRoomImpl implements BookedRoomService {
    private final BookedRoomRepository bookedRoomRepository;
    private final RoomService roomService;


    public List<BookedRoom> getAllBookedRooms(Long roomId){
        return null;
    }

    @Override
    public List<BookedRoom> getAllBookingsByRoomId(Long roomId) {
        return bookedRoomRepository.findByRoomId(roomId);
    }

    @Override
    public String saveBooking(Long roomId, BookedRoom bookingRequest) {
        if(bookingRequest.getCheckOutDate().isBefore(bookingRequest.getCheckInDate())){
        throw new InvalidBookingRequestException("Check-in date must come before check-out date");
        }
        Room rom = roomService.getRoomById(roomId).get();
        List<BookedRoom> existingBookedRooms = rom.getBookings();
        boolean roomisAvailable = roomIsAvailable(bookingRequest,existingBookedRooms);
        if(!roomisAvailable){
            rom.addBookedRoom(bookingRequest);
            bookedRoomRepository.save(bookingRequest);
        }
        else
        {
            throw new InvalidBookingRequestException("This room has been booked for the selected date!");
        }

        return bookingRequest.getBookingConfirmationCode();




    }



    @Override
    public void cancelBooking(Long bookingId) {
        bookedRoomRepository.deleteById(bookingId);

    }

    @Override
    public BookedRoom findByBookingConfirmationCode(String confirmationCode) {
        return bookedRoomRepository.findByBookingConfirmationCode(confirmationCode);
    }

    @Override
    public List<BookedRoom> getAllBookings() {
        return bookedRoomRepository.findAll();
    }

    private boolean roomIsAvailable(BookedRoom bookingRequest, List<BookedRoom> existingBookedRooms) {
        return false;
    }
}
