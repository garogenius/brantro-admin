"use client";

import { Card } from 'react-bootstrap'

const SocialAccountTableShimmer = () => {
  return (
    <Card className="shadow-sm">
      <div className="table-responsive">
        <table className="table align-middle mb-0 table-hover table-centered">
          <thead className="bg-light-subtle">
            <tr>
              <th>Platform</th>
              <th>Handle</th>
              <th>Followers</th>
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
                <td className="placeholder-glow">
                  <div className="d-flex gap-1">
                    <span className="placeholder col-3 rounded-pill"></span>
                    <span className="placeholder col-3 rounded-pill"></span>
                  </div>
                </td>
                <td>
                  <div className="placeholder-glow">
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

export default SocialAccountTableShimmer;

