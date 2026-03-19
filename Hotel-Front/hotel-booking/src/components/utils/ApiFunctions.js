import axios from "axios"

export const api = axios.create({
  // IMPORTANT: this must be your BACKEND port, not the React port
  baseURL: "http://localhost:9192",
})

export async function addRoom(photo, roomType, roomPrice) {
  const formData = new FormData()
  formData.append("photo", photo)
  formData.append("roomPrice", roomPrice)
  formData.append("roomType", roomType)

  const response = await api.post("/rooms/add/new-room", formData)

  // backend currently returns 200 OK. Accept both 200 and 201
  return response.status === 200 || response.status === 201
}

/**
 * This function gets all roomTypes from database
 * and guarantees that it returns an ARRAY (or [] on error)
 */
export async function getRoomTypes() {
  try {
    const response = await api.get("/rooms/room/types")
    let data = response.data

    // If backend returns a JSON string instead of array, try to parse it
    if (typeof data === "string") {
      try {
        data = JSON.parse(data)
      } catch (e) {
        console.error("Could not parse room types string:", data)
        return []
      }
    }

    if (!Array.isArray(data)) {
      console.error("Expected an array of room types, got:", data)
      return []
    }

    return data
  } catch (error) {
    console.error("Error fetching room types:", error)
    return [] // avoid crashing UI
  }



}


export async function getAllRooms(){
    try {
        const result=await api.get("/rooms/all-rooms")
        return result.data;
    } catch (error) {
        throw new Error("ERROR FETCHING ROOMS")
    }
  }



  
  /*This function updates room by the id*/
  export async function deleteRooms(roomId) {

    try {
        
        const result=await api.delete(`/rooms/delete/room/${roomId}`)
        return result.data


    } catch (error) {
        
        throw new Error(`Error deleting room ${error.message}`)
    }
    
  }

  /*This function gets room by the id*/
  export async function getRoomById(roomId) {
    try {
      const result=await api.get(`/rooms/room/${roomId}`)
      return result.data      
    
    } catch (error) {
      throw new Error(`Error fetching room ${error.message}`)

      
    }
    
  }

  export async function updateRoom(roomId,roomData)
  {

    const formData=new FormData()
    formData.append("roomType",roomData.roomType)
    formData.append("roomPrice",roomData.roomPrice)
    formData.append("photo",roomData.photo)
    const response =await api.put(`rooms/update/${roomId}`,formData)

    return response
  }



/*Functie care salveaza noul booking in database*/

  export async function bookRoom(roomId,booking)
  {
    try {
      const response=await api.post(`/bookings/room/${roomId}/booking`,booking)
      return response.data
    } catch (error) {
      if(error.response && error.response.data)
      {
        throw new Error(error.response.data)
      }
      else
      {
        throw new Error(`Error booking room:${error.message}`)
      }
      
    }
  }
  /*Functie care returneaza booking din database*/
  export async function getAllBookings()
  {
    try{
      const result=await api.get(`/bookings/all-bookings`)
      return result.data
    }
    catch(error)
    {
      throw new Error(`Error fetching bookings:${error.message}`)
    }
  }

    /*Functie care returneaza booking dupa confcode*/
  export async function getBookingByConfirmationCode(confirmationCode)
  {
    try{
      const result=await api.get(`/bookings/confirmation/${confirmationCode}`)
      return result.data
    }
    catch(error)
    {
      if(error.response && error.response.data)
      {
        throw new Error(error.response.data)
      }else
      {
        throw new Error(`Error find booking:${error.message}`)
      }
      
    }
    
  }
   /*Functie care sterge booking din database*/
  export async function cancelBooking(bookingId)
{
try {
  
  const result=await api.delete(`/bookings/booking/${bookingId}/delete`)
  return result.data

} catch (error) {
  throw new Error(`Error canceling booking:${error.message}`)
  
}
}
