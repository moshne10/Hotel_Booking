
import { getRoomById, updateRoom } from "../utils/ApiFunctions"
import ExistingRooms from './ExistingRooms'
import React, {useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import RoomTypeSelector from "../common/RoomTypeSelector"


const EditRoom = () => {

  const [room, setRoom] = useState({
      photo: null,
      roomType: "",
      roomPrice: ""
    })
  
    const [imagePreview, setImagePreview] = useState("")
    const [successMessage, setSuccessMessage] = useState("")
    const [errorMessage, setErrorMessage] = useState("")
    


    const {roomId}=useParams()

    const handleInputChange=(event)=>{
      const{name,value}=event.target
      setRoom({...room,[name]:value})
    }

    const handleImageChange = (e) => {
    const selectedImage = e.target.files[0]
    if (!selectedImage) return

    setRoom((prev) => ({ ...prev, photo: selectedImage }))
    setImagePreview(URL.createObjectURL(selectedImage))
  }


  const makeImagePreview = (photo) => {
  if (!photo) return ""
  // otherwise assume it's raw base64 from backend
  return `data:image/jpeg;base64,${photo}`   // or image/png if that's what you use
}

  useEffect(()=>
  {
    const fetchRoom=async()=>
    {
      try {
        
        const roomData = await getRoomById(roomId)
setRoom(roomData)

// assume your backend stores raw base64 without prefix
if (roomData.photo) {
  setImagePreview(`data:image/jpeg;base64,${roomData.photo}`)
  // or image/png depending on what you store
} else {
  setImagePreview("")
}
      } catch (error) {
        console.error(error);
        
      }
    }
  fetchRoom()
  },[roomId])



  const handleSubmit = async (e) => {
      e.preventDefault()
      try {
        const response = await updateRoom(roomId,room)
  
        if (response.status===200) {
          setSuccessMessage("Room updated succesfully!")
          const updatedRoomData=await getRoomById(roomId)
          setRoom(updatedRoomData)
          setImagePreview(makeImagePreview(updatedRoomData.photo))
          setErrorMessage("")
        } else {
          setErrorMessage("Error adding room")
        }
      } catch (error) {
        setErrorMessage(error.message || "Error updating room")
      }
    }
  
  
  return (
    <>
      <section className="container mt-5 mb-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <h3 className="mt-5 mb-2">Edit Room</h3>

            {successMessage && (
              <div className="alert alert-success">{successMessage}</div>
            )}
            {errorMessage && (
              <div className="alert alert-danger">{errorMessage}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="roomType" className="form-label">
                  Room Type
                </label>
                <input
                  className="form-control"
                  id="roomType"
                  name="roomType"
                  type="text"
                  value={room.roomType}
                  onChange={handleInputChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="roomPrice" className="form-label">
                  Room Price
                </label>
                <input
                  className="form-control"
                  required
                  id="roomPrice"
                  name="roomPrice"
                  type="number"
                  value={room.roomPrice}
                  onChange={handleInputChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="photo" className="form-label">
                  Photo
                </label>
                <input
                  id="photo"
                  name="photo"
                  type="file"
                  className="form-control"
                  onChange={handleImageChange}
                />

                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview Room"
                    style={{ maxWidth: "400px", maxHeight: "400px" }}
                    className="mb-3 mt-3"
                  />
                )}
              </div>

              <div className="d-grid d-md-flex mt-2">
              <Link to={"/existing-rooms"} className="btn btn-outline-primary ml-5">
              Back
              </Link>
                <button className="btn btn-outline-primary ml-5" type="submit">
                  Edit Room
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default EditRoom