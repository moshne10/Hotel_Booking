import React, { useEffect, useState } from 'react'
import moment from 'moment'
import { useNavigate } from 'react-router-dom'

const BookingSummary = ({ booking, payment, isFormValid, onConfirm }) => {
  const checkInDate = moment(booking.checkInDate)
  const checkOutDate = moment(booking.checkOutDate)

  const numberOfDays = checkOutDate.diff(checkInDate, 'days')

  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false)
  const [isProcessingPayment, setIsProcessingPayment] = useState(false)
  const navigate = useNavigate()

  const handleConfirmBooking = () => {
    if (!isFormValid) return

    setIsProcessingPayment(true)
    setTimeout(() => {
      setIsProcessingPayment(false)
      setIsBookingConfirmed(true)
      onConfirm()
    }, 3000)
  }

  useEffect(() => {
    if (isBookingConfirmed) {
      // now goes to /booking-succes (your spelling)
      navigate('/booking-succes')
    }
  }, [isBookingConfirmed, navigate])

  return (
    <div className="booking-summary-container" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h2>Booking Summary</h2>

      <div
        className="summary-card"
        style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '1.5rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}
      >
        <section style={{ marginBottom: '1rem' }}>
          <h3>Guest Information</h3>
          <p><strong>Name:</strong> {booking.guestFullName || '-'}</p>
          <p><strong>Email:</strong> {booking.guestEmail || '-'}</p>
        </section>

        <hr />

        <section style={{ marginBottom: '1rem' }}>
          <h3>Stay Details</h3>
          <p>
            <strong>Check-in:</strong>{' '}
            {booking.checkInDate ? checkInDate.format('YYYY-MM-DD') : '-'}
          </p>
          <p>
            <strong>Check-out:</strong>{' '}
            {booking.checkOutDate ? checkOutDate.format('YYYY-MM-DD') : '-'}
          </p>
          <p><strong>Nights:</strong> {numberOfDays > 0 ? numberOfDays : 0}</p>
          <p>
            <strong>Guests:</strong>{' '}
            {booking.numOfAdults || 0} adult(s)
            {booking.numOfChildren ? `, ${booking.numOfChildren} child(ren)` : ''}
          </p>
        </section>

        <hr />

        <section style={{ marginBottom: '1rem' }}>
          <h3>Payment</h3>
          <p><strong>Price per stay:</strong> ${payment?.toFixed(2) || '0.00'}</p>
        </section>

        <button
          type="button"
          onClick={handleConfirmBooking}
          disabled={!isFormValid || isProcessingPayment}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            borderRadius: '6px',
            border: 'none',
            cursor: isFormValid && !isProcessingPayment ? 'pointer' : 'not-allowed',
            backgroundColor: isFormValid && !isProcessingPayment ? '#007bff' : '#999',
            color: '#fff',
            fontSize: '1rem',
            fontWeight: 600
          }}
        >
          {isProcessingPayment ? 'Processing payment…' : 'Confirm Booking'}
        </button>

        {isProcessingPayment && (
          <p style={{ marginTop: '0.75rem', fontStyle: 'italic', fontSize: '0.9rem' }}>
            Please don’t close this page while we process your payment.
          </p>
        )}
      </div>
    </div>
  )
}

export default BookingSummary
