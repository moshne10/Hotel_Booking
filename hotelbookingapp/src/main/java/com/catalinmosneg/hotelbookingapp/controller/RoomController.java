package com.catalinmosneg.hotelbookingapp.controller;

import com.catalinmosneg.hotelbookingapp.exception.PhotoRetrievalException;
import com.catalinmosneg.hotelbookingapp.exception.ResourceNotFoundException;
import com.catalinmosneg.hotelbookingapp.model.BookedRoom;
import com.catalinmosneg.hotelbookingapp.model.Room;
import com.catalinmosneg.hotelbookingapp.response.BookedRoomResponse;
import com.catalinmosneg.hotelbookingapp.response.RoomResponse;
import com.catalinmosneg.hotelbookingapp.service.RoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.sql.rowset.serial.SerialBlob;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequiredArgsConstructor
@RequestMapping("/rooms")
@CrossOrigin(origins = "http://localhost:5173")
public class RoomController {

    private final RoomService roomService;

    @PostMapping("/add/new-room")
    public ResponseEntity<RoomResponse> addRoom(
            @RequestParam("photo") MultipartFile photo,
            @RequestParam("roomType") String roomType,
            @RequestParam("roomPrice") BigDecimal roomPrice) throws SQLException, IOException {

        Room savedRoom = roomService.addNewRoom(photo, roomType, roomPrice);

        RoomResponse response =
                new RoomResponse(savedRoom.getId(), savedRoom.getRoomType(), savedRoom.getRoomPrice());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/room/types")
    public List<String> getRoomTypes() {
        return roomService.getAllRoomTypes();
    }

    // 🔹 endpoint folosit de frontend pentru tabel
    @GetMapping("/all-rooms")
    public ResponseEntity<List<RoomResponse>> getAllRooms() {
        List<Room> rooms = roomService.getAllRooms();

        List<RoomResponse> roomResponses = rooms.stream()
                .map(this::getRoomResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(roomResponses);
    }

    // 🔹 mapează Room -> RoomResponse (inclusiv foto în Base64)

    @DeleteMapping("/delete/room/{roomId}")
    private ResponseEntity<Void>deleteRoom(@PathVariable("roomId") Long roomId) {
        roomService.deleteRoom(roomId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
    private RoomResponse getRoomResponse(Room room) {
        // deocamdată nu mapăm rezervările – listă goală
        List<BookedRoomResponse> bookingInfo = new ArrayList<>();

        byte[] photoBytes = null;
        Blob photoBlob = room.getPhoto();
        if (photoBlob != null) {
            try {
                photoBytes = photoBlob.getBytes(1, (int) photoBlob.length());
            } catch (SQLException e) {
                throw new PhotoRetrievalException("Error retrieving photo");
            }
        }

        // folosim constructorul care face Base64 în interior
        return new RoomResponse(
                room.getId(),
                bookingInfo,
                photoBytes,
                room.isBooked(),
                room.getRoomPrice(),
                room.getRoomType()
        );
    }

    // momentan doar placeholder – returnează listă goală
    private List<BookedRoom> getAllBookingsByRoomId(Long roomId) {
        return new ArrayList<>();
    }

    @PutMapping("/update/{roomId}")
    public ResponseEntity<RoomResponse> updateRoom(@PathVariable Long roomId,
                                                   @RequestParam(required = false) String roomType,
                                                   @RequestParam(required = false) BigDecimal roomPrice,
                                                   @RequestParam(required = false) MultipartFile photo) throws IOException, SQLException {

        byte[] photoBytes = photo != null && !photo.isEmpty()?
                photo.getBytes():roomService.getRoomPhotoByRoomId(roomId);

        Blob photoBlob=photoBytes != null && photoBytes.length>0? new SerialBlob(photoBytes):null;

        Room theRoom=roomService.updateRoom(roomId,roomType,roomPrice,photoBytes);
        theRoom.setRoomType(roomType);
        RoomResponse roomResponse = getRoomResponse(theRoom);
        return ResponseEntity.ok(roomResponse);
    }

    @GetMapping("/room/{roomId}")
    public ResponseEntity<Optional<RoomResponse>> getRoomById(@PathVariable Long roomId) {
        Optional<Room>theRoom=roomService.getRoomById(roomId);

        return theRoom.map(room -> {
            RoomResponse roomResponse = getRoomResponse(room);
            return ResponseEntity.ok(Optional.of(roomResponse));
        }).orElseThrow(()->new ResourceNotFoundException("Room not found"));
    }
}
