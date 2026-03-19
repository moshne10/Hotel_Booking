// src/components/room/ExistingRooms.jsx
import React, { useEffect, useState } from "react"
import { deleteRooms, getAllRooms } from "../utils/ApiFunctions"
import RoomFilter from "../common/RoomFIlter"
import RoomPaginator from "../common/RoomPaginator"
import { Link } from "react-router-dom"
import{FaEye,FaEdit,FaTrashAlt, FaPlus, FaBackspace} from "react-icons/fa"
import { BrowserRouter } from "react-router-dom"

const ExistingRooms = () => {
  const [rooms, setRooms] = useState([])            // toate camerele
  const [filteredRooms, setFilteredRooms] = useState([]) // camerele filtrate
  const [currentPage, setCurrentPage] = useState(1)
  const [roomsPerPage] = useState(8)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  const fetchRooms = async () => {
    setIsLoading(true)
    try {
      const result = await getAllRooms()
      setRooms(result)
      setFilteredRooms(result) // inițial nu e niciun filtru
    } catch (error) {
      setErrorMessage(error.message || "Error fetching rooms")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchRooms()
  }, [])

  const handlePaginationClick = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  const handleDelete = async(roomId)=>
  {
    try {

        const result=await deleteRooms(roomId)
        if(result === "")
        {
            setSuccessMessage(`Room No ${roomId} was deleted`)
            fetchRooms()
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

  const calculateTotalPages = (filteredRooms, roomsPerPage) => {
    const totalRooms = filteredRooms.length
    return totalRooms > 0 ? Math.ceil(totalRooms / roomsPerPage) : 1
  }

  const indexOfLastRoom = currentPage * roomsPerPage
  const indexOfFirstRoom = indexOfLastRoom - roomsPerPage
  const currentRooms = filteredRooms.slice(indexOfFirstRoom, indexOfLastRoom)

  return (
    <>
      {isLoading ? (
        <p>Loading existing rooms...</p>
      ) : (
        <section className="mt-5 mb-5 container">
          <div className="d-flex justify-content-between mb-3 mt-5">
            <h2>Existing rooms</h2>

            <Link to={"/add-room"}>
            <FaPlus/>Add Room
            </Link>

          </div>
          <Link to={"/admin"}>
            <FaBackspace/>Back to Admin Panel
            </Link>

          

          {errorMessage && (
            <div className="alert alert-danger">{errorMessage}</div>
          )}
          {successMessage && (
            <div className="alert alert-success">{successMessage}</div>
          )}

          <div className="mb-3">
            <RoomFilter data={rooms} setFilteredData={setFilteredRooms} />
          </div>

          <table className="table table-bordered table-hover">
            <thead>
              <tr className="text-center">
                <th>ID</th>
                <th>Room Type</th>
                <th>Room Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
  {currentRooms.length > 0 ? (
    currentRooms.map((room, index) => (
      <tr
        key={room.id ?? `room-${index}`}   // 👈 fallback dacă id e null/undefined
        className="text-center"
      >
        <td>{room.id}</td>
        <td>{room.roomType}</td>
        <td>{room.roomPrice}</td>
        <td className="gap-2">
          <Link to={`/edit-room/${room.id}`}>  
          <span className="btn btn-info btn">
            <FaEye/>
          </span>
          <span className="btn btn-warning btn">
            <FaEdit/>
            </span>
          
          </Link>

          
          
        
          <button className="btn btn btn-danger"
          onClick={()=>handleDelete(room.id)}>

            <FaTrashAlt/>

          </button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="4" className="text-center">
        No rooms found.
      </td>
    </tr>
  )}
</tbody>

          </table>

          <RoomPaginator
            currentPage={currentPage}
            totalPages={calculateTotalPages(filteredRooms, roomsPerPage)}
            onPageChange={handlePaginationClick}
          />
        </section>
      )}
    </>
  )
}

export default ExistingRooms
