"use client";

import { Card } from 'react-bootstrap'

const AdPlacementTableShimmer = () => {
  return (
    <Card className="shadow-sm">
      <div className="table-responsive">
        <table className="table align-middle mb-0 table-hover table-centered">
          <thead className="bg-light-subtle">
            <tr>
              <th>ID</th>
              <th>Advertiser</th>
              <th>Platform</th>
              <th>Amount</th>
              <th>Scheduled Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 6 }).map((_, idx) => (
              <tr key={idx}>
                <td className="placeholder-glow"><span className="placeholder col-3"></span></td>
                <td className="placeholder-glow">
                  <span className="placeholder col-6 d-block mb-1"></span>
                  <span className="placeholder col-8"></span>
                </td>
                <td className="placeholder-glow"><span className="placeholder col-5"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-5"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-6"></span></td>
                <td className="placeholder-glow"><span className="placeholder col-4 rounded-pill"></span></td>
                <td>
                  <div className="d-flex gap-2 placeholder-glow">
                    <span className="placeholder rounded" style={{ width: 70, height: 32 }} />
                    <span className="placeholder rounded" style={{ width: 60, height: 32 }} />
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

export default AdPlacementTableShimmer;

