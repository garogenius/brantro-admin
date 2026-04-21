"use client";

const SocialAccountCardShimmer = () => {
  return (
    <div className="row g-2">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="col-md-6 col-xl-4">
          <div className="card">
            <div className="placeholder-glow">
              <div className="bg-light placeholder" style={{ height: 140 }} />
            </div>
            <div className="card-body placeholder-glow">
              <div className="placeholder col-8 mb-2" />
              <div className="placeholder col-6 mb-2" />
              <div className="placeholder col-4 mb-2" />
              <div className="placeholder col-5 mb-3" />
              <div className="d-flex gap-2 mt-3">
                <span className="placeholder col-3" style={{ height: 38 }} />
                <span className="placeholder col-5" style={{ height: 38 }} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SocialAccountCardShimmer;






