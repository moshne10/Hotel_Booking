import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import Header from '../common/Header'
import { FaBackspace } from 'react-icons/fa'

const BookingSucces = () => {
    const location=useLocation()
    const message=location.state?.message
    const error=location.state?.error

  return (
    <div className='container'>
        <Header title="Booking Succes"/>
        <div className='mt-5'>
        {message ? (
            <div>
                <h3 className='text-succes'>
                Booking Succes!
                </h3>
                <p className='text-succes'>{message}</p>
                <Link to={'/'}>
                <FaBackspace/> 
                Return to Home Page
                </Link>

            </div>
        ):(
            <div>
                <h3 className='text-danger'>
                Error Booking Room!
                </h3>
                <p className='text-danger'>{message}</p>

            </div>

        )}

        </div>

    </div>
  )
}

export default BookingSucces