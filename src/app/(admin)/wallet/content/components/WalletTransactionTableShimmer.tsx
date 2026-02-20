"use client";

import { Card } from 'react-bootstrap'

const WalletTransactionTableShimmer = () => {
    return (
        <Card className="border-0 shadow-sm mb-0">
            <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered">
                    <thead className="bg-light-subtle">
                        <tr>
                            <th className="fw-semibold">ID</th>
                            <th className="fw-semibold">Type</th>
                            <th className="fw-semibold">Amount</th>
                            <th className="fw-semibold">Reference</th>
                            <th className="fw-semibold">Date</th>
                            <th className="fw-semibold text-end">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.from({ length: 10 }).map((_, idx) => (
                            <tr key={idx}>
                                <td className="placeholder-glow"><span className="placeholder col-3"></span></td>
                                <td className="placeholder-glow"><span className="placeholder col-5"></span></td>
                                <td className="placeholder-glow"><span className="placeholder col-6"></span></td>
                                <td className="placeholder-glow"><span className="placeholder col-7"></span></td>
                                <td className="placeholder-glow"><span className="placeholder col-6"></span></td>
                                <td className="text-end">
                                    <div className="d-flex justify-content-end placeholder-glow">
                                        <span className="placeholder rounded" style={{ width: 80, height: 32 }} />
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

export default WalletTransactionTableShimmer;
