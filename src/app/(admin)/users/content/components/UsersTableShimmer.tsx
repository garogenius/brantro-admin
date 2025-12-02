"use client";

import { Card, CardFooter, CardTitle } from 'react-bootstrap'

const UsersTableShimmer = () => {
  return (
    <Card>
      <div className="d-flex card-header justify-content-between align-items-center">
        <CardTitle as={'h4'} className="placeholder-glow mb-0">
          <span className="placeholder col-3"></span>
        </CardTitle>
        <div className="d-flex gap-2 align-items-center placeholder-glow">
          <span className="placeholder col-4"></span>
          <span className="placeholder col-2"></span>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table align-middle mb-0 table-hover table-centered">
          <thead className="bg-light-subtle">
            <tr>
              <th style={{ width: 20 }}>
                <div className="form-check">
                  <span className="placeholder rounded" style={{ width: 16, height: 16 }} />
                </div>
              </th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 6 }).map((_, idx) => (
              <tr key={idx}>
                <td>
                  <div className="form-check">
                    <span className="placeholder rounded" style={{ width: 16, height: 16 }} />
                  </div>
                </td>
                <td className="placeholder-glow"><span className="placeholder col-6"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-7"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-4"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-4"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-5"></span></td>
                <td>
                  <div className="d-flex gap-2 placeholder-glow">
                    <span className="placeholder rounded" style={{ width: 80, height: 32 }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CardFooter className="border-top">
        <div className="d-flex justify-content-end placeholder-glow">
          <span className="placeholder col-2"></span>
        </div>
      </CardFooter>
    </Card>
  )
}

export default UsersTableShimmer
