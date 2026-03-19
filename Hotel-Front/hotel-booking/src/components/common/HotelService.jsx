import React from 'react'
import { Container } from 'react-bootstrap'
import Header from './Header'
import {Row} from 'react-bootstrap'
import { FaClock, FaUtensils, FaWifi,FaWineGlass,FaDumbbell,FaSwimmer } from 'react-icons/fa'
import {Col} from 'react-bootstrap'
import { Card } from 'react-bootstrap'

const HotelService = () => {
  return (
    <>
    <Container className='mb-2'>
        <Header title={"Our Services"}/>
       
        <hr/>
         <Row>
            <h4 className='text-center'>
                Services at <span className='hotel-color'>lakeSide Hotel</span>
            </h4>
        </Row>

        <Row xs={1} md={2} lg={3} className='g-4 mt-2'>
            <Col>
            <Card>
                <Card.Body>
                    <Card.Title className='hotel-color'>
                    
                        <FaClock/>24-Hour Front Desk
                      
                    </Card.Title>
                    <Card.Text>
                        Available for any problem you have 24/7.
                    </Card.Text>
                </Card.Body>

            </Card>
            </Col>
            <Col>
            <Card>
                <Card.Body>
                    <Card.Title className='hotel-color'>
                        <FaWifi/>WiFi

                    </Card.Title>
                    <Card.Text>
                        Stay connected with high-speed internet access.
                    </Card.Text>
                </Card.Body>

            </Card>
            </Col>

            <Col>
            <Card>
                <Card.Body>
                    <Card.Title className='hotel-color'>
                        <FaUtensils/>Breakfast

                    </Card.Title>
                    <Card.Text>
                        Start your day with a delicious breakfast.
                    </Card.Text>
                </Card.Body>

            </Card>
            </Col>

            <Col>
            <Card>
                <Card.Body>
                    <Card.Title className='hotel-color'>
                        <FaWineGlass/>Mini-bar

                    </Card.Title>
                    <Card.Text>
                        A large selection of drinks in your room.
                    </Card.Text>
                </Card.Body>

            </Card>
            </Col>

            <Col>
            <Card>
                <Card.Body>
                    <Card.Title className='hotel-color'>
                        <FaDumbbell/>Gym

                    </Card.Title>
                    <Card.Text>
                        Visit our gym to stay in shape even on vacation
                    </Card.Text>
                </Card.Body>

            </Card>
            </Col>

            <Col>
            <Card>
                <Card.Body>
                    <Card.Title className='hotel-color'>
                        <FaSwimmer/>Out-Door Pool

                    </Card.Title>
                    <Card.Text>
                        For our guests who like swimming or relaxing by the pool.
                    </Card.Text>
                </Card.Body>

            </Card>
            </Col>
        </Row>

        


    </Container>

    </>
  )
}

export default HotelService