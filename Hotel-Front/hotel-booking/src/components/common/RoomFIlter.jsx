// src/common/RoomFilter.jsx
import React, { useState } from "react"

const RoomFilter = ({ data, setFilteredData }) => {
  const [filter, setFilter] = useState("")

  const handleSelectChange = (e) => {
    const selectedRoomType = e.target.value
    setFilter(selectedRoomType)

    if (selectedRoomType === "") {
      // dacă nu e nimic selectat, arătăm toate camerele
      setFilteredData(data)
      return
    }

    const filteredRooms = data.filter((room) =>
      String(room.roomType)
        .toLowerCase()
        .includes(selectedRoomType.toLowerCase())
    )

    setFilteredData(filteredRooms)
  }

  const clearFilter = () => {
    setFilter("")
    setFilteredData(data)
  }

  // listă de tipuri de cameră unice (cu opțiune goală la început)
  const roomTypes = ["", ...new Set(data.map((room) => room.roomType))]

  return (
    <div className="input-group mb-3">
      <span className="input-group-text" id="room-type-filter">
        Filter Rooms by type
      </span>

      <select
        className="form-select"
        value={filter}
        onChange={handleSelectChange}
      >
        <option value={""}>Select a room type to filter...</option>
        {roomTypes.map((type, index) => (
          <option key={index} value={String(type)}>
            {String(type)}
          </option>
        ))}
      </select>

      <button className="btn btn-hotel" type="button" onClick={clearFilter}>
        Clear Filter
      </button>
    </div>
  )
}

export default RoomFilter
