// RoomTypeSelector.jsx
import React, { useEffect, useState } from "react"
import { getRoomTypes } from "../utils/ApiFunctions"

const RoomTypeSelector = ({ handleNewRoomInputChange, newRoom }) => {
  const [roomTypes, setRoomTypes] = useState([])
  const [showNewRoomTypeInput, setShowNewRoomTypeInput] = useState(false)
  const [newRoomType, setNewRoomType] = useState("")

  useEffect(() => {
    const fetchRoomTypes = async () => {
      const types = await getRoomTypes()
      setRoomTypes(types)
    }

    fetchRoomTypes()
  }, [])

  const handleNewRoomTypeInputChange = (e) => {
    setNewRoomType(e.target.value)
  }

  const handleAddNewRoomType = () => {
    if (newRoomType !== "") {
      setRoomTypes((prev) => {
        const safePrev = Array.isArray(prev) ? prev : []
        return [...safePrev, newRoomType]
      })
      setNewRoomType("")
      setShowNewRoomTypeInput(false)
    }
  }

  if (!newRoom) return null

  const hasRoomTypes = Array.isArray(roomTypes) && roomTypes.length > 0

  return (
    <>
      {hasRoomTypes && (
        <div>
          <select
            id="roomType"
            name="roomType"
            className="form-select"
            value={newRoom.roomType}
            onChange={(e) => {
              if (e.target.value === "AddNew") {
                setShowNewRoomTypeInput(true)
              } else {
                setShowNewRoomTypeInput(false)
                handleNewRoomInputChange(e)
              }
            }}
          >
            <option value={""}>Select a room type</option>
            <option value={"AddNew"}>Add New</option>

            {roomTypes.map((type, index) => (
              <option key={index} value={type}>
                {type}
              </option>
            ))}
          </select>

          {showNewRoomTypeInput && (
            <div className="input-group mt-2">
              <input
                className="form-control"
                type="text"
                placeholder="Enter a new room type"
                value={newRoomType}
                onChange={handleNewRoomTypeInputChange}
              />

              <button
                className="btn btn-hotel"
                type="button"
                onClick={handleAddNewRoomType}
              >
                Add
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}

export default RoomTypeSelector
