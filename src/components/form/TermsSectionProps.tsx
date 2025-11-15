"use client";

import React from "react";

interface TermsSectionProps {
  required?: boolean;
  name?: string;
  onChange?: (accepted: boolean) => void;
}

const TermsSection = ({
  required = true,
  name,
  onChange,
}: TermsSectionProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.checked);
  };

  return (
    <div className="mt-3">
      <h4>
        Terms & Conditions <span className="fs-14 text-muted">(Agreement)</span>
      </h4>

      <p className="text-muted">
        By uploading this template, you confirm you own full rights to the
        design and agree to Screensy’s content policies, licensing rules, and
        community standards.
      </p>

      <div className="form-check mt-2">
        <input
          className="form-check-input"
          type="checkbox"
          id="agreeTerms"
          name={name}
          checked={true}
          required={required}
          onChange={handleChange}
        />
        <label className="form-check-label" htmlFor="agreeTerms">
          I agree to the Terms & Conditions
          {required && <span className="text-danger ms-1">*</span>}
        </label>
      </div>
    </div>
  );
};

export default TermsSection;
