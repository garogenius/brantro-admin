"use client";

const ComplaintDetailsShimmer = () => {
  return (
    <div className="container">
      <div className="row g-2">
        <div className="col-lg-4">
          <div className="card">
            <div className="card-body placeholder-glow">
              <div className="bg-light placeholder w-100 mb-3" style={{ height: 220 }} />
              <div className="d-flex gap-2">
                <span className="placeholder col-3" />
                <span className="placeholder col-3" />
                <span className="placeholder col-3" />
              </div>
            </div>
            <div className="card-footer placeholder-glow d-flex gap-2">
              <span className="placeholder col-5" style={{ height: 38 }} />
              <span className="placeholder col-2" style={{ height: 38 }} />
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card">
            <div className="card-body placeholder-glow">
              <div className="placeholder col-6 mb-2" />
              <div className="placeholder col-4 mb-4" />
              <div className="placeholder col-12 mb-2" />
              <div className="placeholder col-11 mb-2" />
              <div className="placeholder col-10 mb-2" />
              <div className="placeholder col-9 mb-2" />
              <div className="placeholder col-8" />

              <div className="row g-2 mt-4">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="col-6 col-md-4 col-lg-2">
                    <div className="bg-light placeholder w-100" style={{ aspectRatio: '1 / 1' }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetailsShimmer;
