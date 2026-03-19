import React from 'react'
import HotelService from '../common/HotelService'
import Parallax from '../common/Parallax'
import MainHeader from '../layouts/MainHeader'
import RoomCarousel from '../common/RoomCarousel'

const Home = () => {
  return (
    <section>
        <MainHeader/>

        <section className='container'>
          
          <Parallax/>
          <RoomCarousel/>
          <HotelService/>
          <Parallax/>
          

        </section>
    </section>
  )
}

export default Home