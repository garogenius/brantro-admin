"use client";

import { Card } from 'react-bootstrap'

const AdSlotTableShimmer = () => {
  return (
    <Card className="shadow-sm">
      <div className="table-responsive">
        <table className="table align-middle mb-0 table-hover table-centered">
          <thead className="bg-light-subtle">
            <tr>
              <th>Platform</th>
              <th>Content Type</th>
              <th>Partner Type</th>
              <th>Price</th>
              <th>Duration</th>
              <th>Audience</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 6 }).map((_, idx) => (
              <tr key={idx}>
                <td className="placeholder-glow"><span className="placeholder col-6"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-5"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-4"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-5"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-4"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-5"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-3 rounded-pill"></span></td>
                <td>
                  <div className="d-flex gap-2 placeholder-glow">
                    <span className="placeholder rounded" style={{ width: 60, height: 32 }} />
                    <span className="placeholder rounded" style={{ width: 70, height: 32 }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default AdSlotTableShimmer;

