package com.catalinmosneg.hotelbookingapp.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.apache.tomcat.util.codec.binary.Base64;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class RoomResponse {

    private Long id;
    private String roomType;
    private BigDecimal roomPrice;
    private boolean isBooked;
    private String photo;
    private List<BookedRoomResponse> bookings;

    // constructor simplu – folosit când vrem doar id, tip, preț
    public RoomResponse(Long id, String roomType, BigDecimal roomPrice) {
        this.id = id;
        this.roomType = roomType;
        this.roomPrice = roomPrice;
    }

    // constructor complet – primește byte[] pentru poză și o convertește în Base64
    public RoomResponse(Long id,
                        List<BookedRoomResponse> bookings,
                        byte[] photoBytes,
                        boolean isBooked,
                        BigDecimal roomPrice,
                        String roomType) {
        this.id = id;
        this.bookings = bookings;
        this.photo = (photoBytes != null ? Base64.encodeBase64String(photoBytes) : null);
        this.isBooked = isBooked;
        this.roomPrice = roomPrice;
        this.roomType = roomType;
    }
}
