import React, { useState } from "react"
import { addRoom } from "../utils/ApiFunctions"
import RoomTypeSelector from "../common/RoomTypeSelector"
import { Link } from "react-router-dom"

const AddRoom = () => {
  const [newRoom, setNewRoom] = useState({
    photo: null,
    roomType: "",
    roomPrice: ""
  })

  const [imagePreview, setImagePreview] = useState("")
  const [successMessage, setSuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const handleRoomInputChange = (e) => {
    const { name, value } = e.target

    if (name === "roomPrice") {
      if (value === "") {
        setNewRoom((prev) => ({ ...prev, roomPrice: "" }))
      } else if (!isNaN(value)) {
        setNewRoom((prev) => ({
          ...prev,
          roomPrice: parseInt(value, 10)
        }))
      }
      return
    }

    setNewRoom((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0]
    if (!selectedImage) return

    setNewRoom((prev) => ({ ...prev, photo: selectedImage }))
    setImagePreview(URL.createObjectURL(selectedImage))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const success = await addRoom(
        newRoom.photo,
        newRoom.roomType,
        newRoom.roomPrice
      )

      if (success) {
        setSuccessMessage("A new room was added to the database")
        setNewRoom({ photo: null, roomType: "", roomPrice: "" })
        setImagePreview("")
        setErrorMessage("")
      } else {
        setErrorMessage("Error adding room")
      }
    } catch (error) {
      setErrorMessage(error.message || "Error adding room")
    }

    setTimeout(()=>{
        setSuccessMessage("")
        setErrorMessage("")
    },3000)
  }

  return (
    <>
      <section className="container mt-5 mb-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <h2 className="mt-5 mb-2">Add a New Room</h2>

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
                <div>
                  <RoomTypeSelector
                    handleNewRoomInputChange={handleRoomInputChange}
                    newRoom={newRoom}
                  />
                </div>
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
                  value={newRoom.roomPrice}
                  onChange={handleRoomInputChange}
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
                <Link to={"/existing-rooms"} className="btn btn-outline-info">
                Back
                </Link>
              
                <button className="btn btn-outline-primary ml-5" type="submit">
                  Save Room
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default AddRoom
