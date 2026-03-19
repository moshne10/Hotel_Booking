import React, { useEffect, useState } from 'react'
import { getAllRooms } from "../utils/ApiFunctions"
import { Link } from "react-router-dom"
import { Container, Card, Carousel, Col, Row } from "react-bootstrap"

const RoomCarousel = () => {
  const [rooms, setRooms] = useState([])
  const [errorMessage, setErrorMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    getAllRooms()
      .then((data) => {
        setRooms(data)
      })
      .catch((error) => {
        setErrorMessage(error.message || "Failed to load rooms")
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  if (isLoading) {
    return <div className="mt-5 text-center">Loading rooms...</div>
  }

  if (errorMessage) {
    return (
      <div className="text-danger text-center my-5">
        Error: {errorMessage}
      </div>
    )
  }

  return (
    <section className="bg-light my-5 py-4 shadow-sm">

      <div className="text-center mb-4">
        <Link to="/browse-all-rooms" className="hotel-color fw-bold">
          Browse all rooms
        </Link>
      </div>

      <Container>
        <Carousel indicators={false} interval={5000} pause="hover" touch>
          {[...Array(Math.ceil(rooms.length / 4))].map((_, index) => (
            <Carousel.Item key={index}>
              <Row className="justify-content-center">
                {rooms.slice(index * 4, index * 4 + 4).map((room) => (
                  <Col
                    key={room.id}
                    xs={12}
                    sm={6}
                    lg={3}
                    className="mb-4"
                  >
                    <Card className="h-100 shadow-sm">
                      <Link to={`/book-room/${room.id}`}>
                        <Card.Img
                          variant="top"
                          src={
                            room.photo
                              ? `data:image/png;base64,${room.photo}`
                              : "/placeholder-room.jpg"
                          }
                          alt={room.roomType}
                          style={{ height: "200px", objectFit: "cover" }}
                        />
                      </Link>

                      <Card.Body className="d-flex flex-column">
                        <Card.Title className="hotel-color">
                          {room.roomType}
                        </Card.Title>

                        <Card.Text className="room-price mb-3">
                          ${room.roomPrice}
                        </Card.Text>

                        <Link
                          to={`/book-room/${room.id}`}
                          className="btn btn-hotel btn-sm mt-auto"
                        >
                          Book Now
                        </Link>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  )
}

export default RoomCarousel
