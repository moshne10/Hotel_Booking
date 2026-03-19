import React from 'react'
import { Link } from 'react-router-dom'

const AdminDashboard = () => {
  return (
    <section className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">

              {/* ✅ CENTERED HEADER */}
              <div className="text-center mb-4">
                <h2 className="mb-2">Admin Panel</h2>
                <p className="text-muted">
                  Manage rooms, bookings, and monitor your hotel activity.
                </p>
              </div>

              <hr />

              <div className="row g-3 mt-3">
                {/* Manage Rooms */}
                <div className="col-md-6">
                  <div className="card h-100 border-0 bg-light">
                    <div className="card-body d-flex flex-column justify-content-between">
                      <div>
                        <h5 className="card-title">Manage Rooms</h5>
                        <p className="card-text text-muted">
                          Add, update, or remove rooms, and manage pricing and photos.
                        </p>
                      </div>
                      <Link
                        to="/existing-rooms"
                        className="btn btn-primary w-100 mt-4"
                      >
                        Go to Rooms
                      </Link>
                    </div>
                  </div>
                </div>

                {/* View All Bookings */}
                <div className="col-md-6">
                  <div className="card h-100 border-0 bg-light">
                    <div className="card-body d-flex flex-column justify-content-between">
                      <div>
                        <h5 className="card-title">View All Bookings</h5>
                        <p className="card-text text-muted">
                          See all reservations, guests, and confirmation details.
                        </p>
                      </div>
                      <Link
                        to="/bookings/all-bookings"
                        className="btn btn-primary w-100 mt-4"
                      >
                        View Bookings
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdminDashboard
