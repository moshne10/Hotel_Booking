package com.catalinmosneg.hotelbookingapp.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.sql.Blob;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import org.apache.commons.lang3.RandomStringUtils;
import org.springframework.web.bind.annotation.CrossOrigin;

@Entity
@Getter
@Setter
@AllArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")

public class Room {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;
    private String roomType;
    private BigDecimal roomPrice;
    private boolean isBooked=false;

    @Lob
    private Blob photo;

    @OneToMany(mappedBy = "room", fetch = FetchType.LAZY,cascade = CascadeType.ALL)
    private List<BookedRoom> bookings;


    public Room() {
        this.bookings = new ArrayList<>();
    }


    public void addBookedRoom(BookedRoom bookedRoom) {
        if(bookings==null)
        {
            bookings = new ArrayList<>();
        }

        bookings.add(bookedRoom);
        bookedRoom.setRoom(this);
        isBooked=true;
        String bookingCode = RandomStringUtils.randomNumeric(10);

        bookedRoom.setBookingConfirmationCode(bookingCode);

    }


}
