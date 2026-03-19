package com.catalinmosneg.hotelbookingapp.repository;

import com.catalinmosneg.hotelbookingapp.model.BookedRoom;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface BookedRoomRepository extends JpaRepository<BookedRoom,Long > {

    List<BookedRoom> findByRoomId(Long roomId);

    BookedRoom findByBookingConfirmationCode(String confirmationCode);
}
