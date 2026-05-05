"use client";

const VettingRequestCardShimmer = () => {
  return (
    <div className="row g-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="col-md-6 col-xl-4">
          <div className="card">
            <div className="card-body placeholder-glow">
              <div className="placeholder col-7 mb-2" />
              <div className="placeholder col-5 mb-2" />
              <div className="placeholder col-4 mb-3" />
              <div className="d-flex gap-2">
                <span className="placeholder col-4" style={{ height: 32 }} />
                <span className="placeholder col-4" style={{ height: 32 }} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VettingRequestCardShimmer;




