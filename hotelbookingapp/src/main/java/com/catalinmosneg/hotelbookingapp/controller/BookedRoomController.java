package com.catalinmosneg.hotelbookingapp.controller;

import com.catalinmosneg.hotelbookingapp.exception.InvalidBookingRequestException;
import com.catalinmosneg.hotelbookingapp.exception.ResourceNotFoundException;
import com.catalinmosneg.hotelbookingapp.model.BookedRoom;
import com.catalinmosneg.hotelbookingapp.model.Room;
import com.catalinmosneg.hotelbookingapp.response.BookedRoomResponse;
import com.catalinmosneg.hotelbookingapp.response.RoomResponse;
import com.catalinmosneg.hotelbookingapp.service.BookedRoomService;
import com.catalinmosneg.hotelbookingapp.service.RoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("bookings")
@CrossOrigin("http://localhost:5173")
public class  BookedRoomController {

    private final BookedRoomService bookedRoomService;
    private final RoomService roomService;


@GetMapping("all-bookings")
    public ResponseEntity<List<BookedRoomResponse>>getAllBookedRooms() {
        List<BookedRoom> bookedRooms = bookedRoomService.getAllBookings();
        List<BookedRoomResponse> bookedRoomResponses = new ArrayList<>();
        for (BookedRoom booking : bookedRooms) {
            BookedRoomResponse bookedRoomResponse = getBookingResponse(booking);
            bookedRoomResponses.add(bookedRoomResponse);
        }
        return ResponseEntity.ok(bookedRoomResponses);

    }
    @GetMapping("/confirmation/{confirmationCode}")
    public ResponseEntity<?> getBookingByConfirmationCode(@PathVariable String confirmationCode) {
        try{
            BookedRoom booking=bookedRoomService.findByBookingConfirmationCode(confirmationCode);
            BookedRoomResponse bookedRoomResponse=getBookingResponse(booking);
            return ResponseEntity.ok(bookedRoomResponse);

        } catch (ResourceNotFoundException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
        }

    }


    @PostMapping("room/{roomId}/booking")

    public ResponseEntity<?>saveBooking(@RequestBody BookedRoom bookingRequest,
                                        @PathVariable Long roomId) {

    try{

        String confirmationCode=bookedRoomService.saveBooking(roomId,bookingRequest);
        return ResponseEntity.ok("Room booked successfully! Your confirmation code is: "+confirmationCode);

    } catch (InvalidBookingRequestException e) {
        return  ResponseEntity.badRequest().body(e.getMessage());
    }


    }
    @DeleteMapping("/booking/{bookingId}/delete")
    public void cancelBooking(@PathVariable Long bookingId) {
    bookedRoomService.cancelBooking(bookingId);
    }


    private BookedRoomResponse getBookingResponse(BookedRoom booking) {
    Room theRoom=roomService.getRoomById(booking.getRoom().getId()).get();
        RoomResponse room=new RoomResponse(theRoom.getId(),
                theRoom.getRoomType(),
                theRoom.getRoomPrice());

        return new BookedRoomResponse(booking.getBookingId(),
                booking.getCheckInDate(),
                booking.getCheckOutDate(),
                booking.getGuestFullName(),
                booking.getGuestEmail(),
                booking.getNumOfAdults(),
                booking.getNumOfChildren(),
                booking.getTotalNumOfGuests(), booking.getBookingConfirmationCode(),
                room);



    }

}
