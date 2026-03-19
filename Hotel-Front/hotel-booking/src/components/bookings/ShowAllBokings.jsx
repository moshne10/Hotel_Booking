import React, { useEffect, useState } from 'react'
import { getAllBookings, cancelBooking } from '../utils/ApiFunctions'
import { Link } from 'react-router-dom'
import { FaEye,FaTrashAlt,FaEdit,FaBackspace } from 'react-icons/fa'
const ShowAllBookings = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [bookings, setBookings] = useState([])
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const fetchBookings = async () => {
    setIsLoading(true)
    try {
      const result = await getAllBookings()
      setBookings(result)
    } catch (error) {
      setErrorMessage(error.message || 'Error fetching bookings')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  const handleDelete= async(bookingId)=>{
    try {
    
            const result=await cancelBooking(bookingId)
            if(result === "")
            {
                setSuccessMessage(`Room No ${bookingId} was deleted`)
                fetchBookings()
            }
            else
            {
                console.error(`Error deleting room: ${result.message}`)
            }
            
        } catch (error) {
            setErrorMessage(error.message)
        }
        setTimeout(()=>{
            setSuccessMessage("")
            setErrorMessage("")
        },3000)

  }

  return (
    <section style={{ maxWidth: '1100px', margin: '2rem auto' }}>
      <h2 style={{ marginBottom: '1rem' }}>All Bookings</h2>

      {/* Loading */}
      {isLoading && <p>Loading bookings...</p>}

      {/* Error */}
      {errorMessage && (
        <div style={{ color: 'red', marginBottom: '1rem' }}>
          {errorMessage}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && bookings.length === 0 && !errorMessage && (
        <p>No bookings found.</p>
      )}

      {/* Table */}
        <Link to={"/admin"}>
                  <FaBackspace/>Back to Admin Panel
                  </Link>
      {!isLoading && bookings.length > 0 && (
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              border: '1px solid #ddd'
            }}
          >
            <thead style={{ backgroundColor: '#f5f5f5' }}>
              <tr>
                <th style={thStyle}>Booking ID</th>
                <th style={thStyle}>Guest Name</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Check-in</th>
                <th style={thStyle}>Check-out</th>
                <th style={thStyle}>Guests</th>
                <th style={thStyle}>Room</th>
                <th style={thStyle}>Price / night</th>
                <th style={thStyle}>Confirmation</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.bookingId}>
                  <td style={tdStyle}>{booking.bookingId}</td>
                  <td style={tdStyle}>{booking.guestFullName}</td>
                  <td style={tdStyle}>{booking.guestEmail}</td>
                  <td style={tdStyle}>{booking.checkInDate}</td>
                  <td style={tdStyle}>{booking.checkOutDate}</td>
                  <td style={tdStyle}>
                    {booking.numOfAdults} A / {booking.numOfChildren} C
                  </td>
                  <td style={tdStyle}>{booking.room?.roomType}</td>
                  <td style={tdStyle}>${booking.room?.roomPrice}</td>
                  <td style={{ ...tdStyle, fontWeight: 'bold' }}>
                    {booking.bookingConfirmationCode}
             
                  <button className="btn btn-sm btn-danger"
                  onClick={()=>handleDelete(booking.bookingId)}>

                    <FaTrashAlt/>

                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

const thStyle = {
  padding: '0.75rem',
  borderBottom: '1px solid #ddd',
  textAlign: 'left',
  fontWeight: 600
}

const tdStyle = {
  padding: '0.75rem',
  borderBottom: '1px solid #eee'
}

export default ShowAllBookings
