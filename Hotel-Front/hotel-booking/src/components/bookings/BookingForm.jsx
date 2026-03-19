import React, { useEffect, useState } from 'react'
import moment from 'moment'
import { getRoomById, bookRoom } from '../utils/ApiFunctions'
import { useNavigate, useParams } from 'react-router-dom'
import BookingSummary from './BookingSummary'

const BookingForm = () => {
  const [isValidated, setIsValidated] = useState(false)
  const [isSubmit, setIsSubmit] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [roomPrice, setRoomPrice] = useState(0)

  const [booking, setBookings] = useState({
    guestFullName: '',
    guestEmail: '',
    checkInDate: '',
    checkOutDate: '',
    numOfAdults: '',
    numOfChildren: ''
  })

  const [roomInfo, setRoomInfo] = useState({
    photo: '',
    roomType: '',
    roomPrice: ''
  })

  const { roomId } = useParams()
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setBookings({ ...booking, [name]: value })
    setErrorMessage('')
    setSuccessMessage('')
  }

  const getRoomPriceById = async (roomId) => {
    try {
      const response = await getRoomById(roomId)
      setRoomPrice(response.roomPrice)
      setRoomInfo({
        photo: response.photo,
        roomType: response.roomType,
        roomPrice: response.roomPrice
      })
    } catch (error) {
      setErrorMessage('Could not load room info.')
      console.error(error)
    }
  }

  useEffect(() => {
    if (roomId) {
      getRoomPriceById(roomId)
    }
  }, [roomId])

  const calculatePayment = () => {
    const checkInDate = moment(booking.checkInDate)
    const checkOutDate = moment(booking.checkOutDate)
    const diffInDays = checkOutDate.diff(checkInDate, 'days') // include 'days'
    const paymentPerDay = roomPrice ? roomPrice : 0
    if (!Number.isFinite(diffInDays) || diffInDays <= 0) return 0
    return diffInDays * paymentPerDay
  }

  const isGuestCountValid = () => {
    const adultCount = parseInt(booking.numOfAdults || 0, 10)
    const childrenCount = parseInt(booking.numOfChildren || 0, 10)
    const totalCount = adultCount + childrenCount

    if (totalCount < 1 || adultCount < 1) {
      setErrorMessage('At least one adult guest is required.')
      return false
    }
    return true
  }

  const isCheckOutDateValid = () => {
    const checkIn = moment(booking.checkInDate)
    const checkOut = moment(booking.checkOutDate)

    if (!checkIn.isValid() || !checkOut.isValid()) {
      setErrorMessage('Please provide valid check-in and check-out dates.')
      return false
    }

    if (!checkOut.isAfter(checkIn)) {
      setErrorMessage('Check-out date must come after check-in date.')
      return false
    }

    setErrorMessage('')
    return true
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget

    const formValid = form.checkValidity()
    const guestsValid = isGuestCountValid()
    const datesValid = isCheckOutDateValid()

    if (!formValid || !guestsValid || !datesValid) {
      e.stopPropagation()
      setIsValidated(true)
      return
    }

    setIsValidated(true)
    setIsSubmit(true) // show BookingSummary
  }

  const handleBooking = async () => {
    try {
      const confirmationCode = await bookRoom(roomId, booking)
      setSuccessMessage(`Booking confirmed! Confirmation code: ${confirmationCode}`)
      navigate('/booking-succes', { state: { message: confirmationCode } })
    } catch (error) {
      setErrorMessage(error.message || 'Failed to complete booking.')
      navigate('/', { state: { error: error.message || 'Failed to complete booking.' } })
    }
  }

  const payment = calculatePayment()
  const isFormValid = isValidated && !errorMessage && payment > 0

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto' }}>
      <h1>Book Your Stay</h1>

      {/* Room Info Card */}
      {roomInfo.roomType && (
        <div style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '1rem',
          marginBottom: '1.5rem',
          display: 'flex',
          gap: '1rem',
          alignItems: 'center'
        }}>
          {roomInfo.photo && (
            <img
              src={`data:image/png;base64, ${roomInfo.photo}`}
              alt={roomInfo.roomType}
              style={{ width: '120px', height: '80px', objectFit: 'cover', borderRadius: '6px' }}
            />
          )}
          <div>
            <h3>{roomInfo.roomType}</h3>
            <p><strong>Price per night:</strong> ${roomInfo.roomPrice}</p>
          </div>
        </div>
      )}

      {/* Messages */}
      {errorMessage && (
        <div style={{ color: 'red', marginBottom: '1rem' }}>
          {errorMessage}
        </div>
      )}
      {successMessage && (
        <div style={{ color: 'green', marginBottom: '1rem' }}>
          {successMessage}
        </div>
      )}

      {/* Booking Form */}
      {!isSubmit && (
        <form noValidate onSubmit={handleSubmit} className={isValidated ? 'was-validated' : ''}>
          <div style={{ marginBottom: '1rem' }}>
            <label>Guest Name</label>
            <input
              type="text"
              name="guestFullName"
              className="form-control"
              value={booking.guestFullName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label>Guest Email</label>
            <input
              type="email"
              name="guestEmail"
              className="form-control"
              value={booking.guestEmail}
              onChange={handleInputChange}
              required
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label>Check-in Date</label>
              <input
                type="date"
                name="checkInDate"
                className="form-control"
                value={booking.checkInDate}
                onChange={handleInputChange}
                required
              />
            </div>

            <div style={{ flex: 1 }}>
              <label>Check-out Date</label>
              <input
                type="date"
                name="checkOutDate"
                className="form-control"
                value={booking.checkOutDate}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label>Number of Adults</label>
              <input
                type="number"
                min="1"
                name="numOfAdults"
                className="form-control"
                value={booking.numOfAdults}
                onChange={handleInputChange}
                required
              />
            </div>

            <div style={{ flex: 1 }}>
              <label>Number of Children</label>
              <input
                type="number"
                min="0"
                name="numOfChildren"
                className="form-control"
                value={booking.numOfChildren}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <strong>Estimated total payment: </strong>${payment.toFixed(2)}
          </div>

          <button type="submit" className="btn btn-primary">
            Review Booking
          </button>
        </form>
      )}

      {/* Booking Summary UI (another "class" being used here) */}
      {isSubmit && (
        <BookingSummary
          booking={booking}
          payment={payment}
          isFormValid={isFormValid}
          onConfirm={handleBooking}
        />
      )}
    </div>
  )
}

export default BookingForm
