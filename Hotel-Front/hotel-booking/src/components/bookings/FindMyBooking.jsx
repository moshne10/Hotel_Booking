import React, { useState } from 'react'
import { getBookingByConfirmationCode } from '../utils/ApiFunctions'

const FindMyBooking = () => {
  const [confirmationCode, setConfirmationCode] = useState('')
  const [bookingResult, setBookingResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!confirmationCode.trim()) return

    setIsLoading(true)
    setErrorMessage('')
    setBookingResult(null)

    try {
      const result = await getBookingByConfirmationCode(confirmationCode)
      setBookingResult(result)
    } catch (error) {
      setErrorMessage('Booking not found')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          {/* SEARCH CARD */}
          <div className="card shadow-sm mb-4">
            <div className="card-body p-4 text-center">
              <h2 className="mb-2">Find My Booking</h2>
              <p className="text-muted">
                Enter your booking confirmation code
              </p>

              <form onSubmit={handleSearch} className="mt-4">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Confirmation Code"
                    value={confirmationCode}
                    onChange={(e) => setConfirmationCode(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary">
                    Search
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* LOADING */}
          {isLoading && <p className="text-center">Loading booking...</p>}

          {/* ERROR */}
          {errorMessage && (
            <div className="alert alert-danger text-center">
              {errorMessage}
            </div>
          )}

          {/* BOOKING DETAILS */}
          {bookingResult && (
            <div className="card shadow-sm">
              <div className="card-body">
                <h4 className="mb-3 text-center">Booking Details</h4>

                <p><strong>Guest:</strong> {bookingResult.guestFullName}</p>
                <p><strong>Email:</strong> {bookingResult.guestEmail}</p>
                <p><strong>Check-in:</strong> {bookingResult.checkInDate}</p>
                <p><strong>Check-out:</strong> {bookingResult.checkOutDate}</p>
                <p><strong>Guests:</strong> {bookingResult.totalNumOfGuests}</p>

                <hr />

                <p>
                  <strong>Room:</strong> {bookingResult.room?.roomType}
                </p>
                <p>
                  <strong>Price per night:</strong> $
                  {bookingResult.room?.roomPrice}
                </p>

                <p className="mt-3 fw-bold text-center">
                  Confirmation Code: {bookingResult.bookingConfirmationCode}
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  )
}

export default FindMyBooking
