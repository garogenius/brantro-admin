'use client'
import React, { useEffect, useState } from 'react'
import { SignupFormData } from '@/hooks/useSignUp'
import { NGStateAPI } from '@/lib/api/ngstate.api'

interface Props {
  formData: SignupFormData
  updateFormData: (data: Partial<SignupFormData>) => void
}

const StepFive = ({ formData, updateFormData }: Props) => {
  const [states, setStates] = useState<{ label: string; value: string }[]>([])
  const [cities, setCities] = useState<{ label: string; value: string }[]>([])
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    NGStateAPI.listStates('Nigeria').then(setStates)
  }, [])

  useEffect(() => {
    if (formData.state) {
      NGStateAPI.listCities('Nigeria', formData.state).then(setCities)
      updateFormData({ city: '' })
    }
  }, [formData.state])

  const passwordsMatch = !formData.confirmPassword || formData.password === formData.confirmPassword

  return (
    <>
      <div className="mb-1">
        <h2 className="font-headline fs-2 fw-bold mb-1 tracking-tight">Final Details</h2>
        <p className="text-muted small">Secure your account and set your location.</p>
      </div>

      <div className="row g-2">
        {/* Personal Info */}
        <div className="col-12">
          {(formData.managementType === 'TALENT_MANAGER' || formData.managementType === 'AGENCY') ? (
            <>
              <label className="fw-bold small d-block mb-1">
                Your Manager's Name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className="form-control-custom w-100 border-0"
                placeholder="Enter your manager's full name"
                value={formData.managerName}
                onChange={e => updateFormData({ managerName: e.target.value })}
              />
            </>
          ) : (
            <>
              <label className="fw-bold small d-block mb-1">Full Name <span className="text-danger">*</span></label>
              <input
                type="text"
                className="form-control-custom w-100 border-0"
                placeholder="e.g. John Doe"
                value={formData.name}
                onChange={e => updateFormData({ name: e.target.value })}
              />
            </>
          )}
        </div>

        <div className="col-12 col-md-6">
          <label className="fw-bold small d-block mb-1">Email Address <span className="text-danger">*</span></label>
          <input
            type="email"
            className="form-control-custom w-100 border-0"
            placeholder="john@example.com"
            value={formData.emailAddress}
            onChange={e => updateFormData({ emailAddress: e.target.value })}
          />
        </div>

        <div className="col-12 col-md-6">
          <label className="fw-bold small d-block mb-1">Phone Number <span className="text-danger">*</span></label>
          <input
            type="tel"
            className="form-control-custom w-100 border-0"
            placeholder="08012345678"
            value={formData.phoneNumber}
            onChange={e => updateFormData({ phoneNumber: e.target.value })}
          />
        </div>

        {/* Location */}
        <div className="col-12 col-md-6">
          <label className="fw-bold small d-block mb-1">State <span className="text-danger">*</span></label>
          <div className="position-relative">
            <select
              className="form-control-custom w-100 border-0 appearance-none"
              value={formData.state}
              onChange={e => updateFormData({ state: e.target.value })}
            >
              <option value="">Select State</option>
              {states.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <span className="material-symbols-outlined position-absolute end-0 top-50 translate-middle-y me-2 text-muted" style={{ pointerEvents: 'none', fontSize: '18px' }}>expand_more</span>
          </div>
        </div>

        <div className="col-12 col-md-6">
          <label className="fw-bold small d-block mb-1">City / LGA <span className="text-danger">*</span></label>
          <div className="position-relative">
            <select
              className="form-control-custom w-100 border-0 appearance-none"
              value={formData.city}
              onChange={e => updateFormData({ city: e.target.value })}
              disabled={!formData.state}
            >
              <option value="">Select City</option>
              {cities.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            <span className="material-symbols-outlined position-absolute end-0 top-50 translate-middle-y me-2 text-muted" style={{ pointerEvents: 'none', fontSize: '18px' }}>expand_more</span>
          </div>
        </div>

        <div className="col-12">
          <label className="fw-bold small d-block mb-1">Address <span className="text-danger">*</span></label>
          <input
            type="text"
            className="form-control-custom w-100 border-0"
            placeholder="123 Sovereign Way"
            value={formData.address}
            onChange={e => updateFormData({ address: e.target.value })}
          />
        </div>

        {/* Password */}
        <div className="col-12 col-md-6">
          <label className="fw-bold small d-block mb-1">Password <span className="text-danger">*</span></label>
          <div className="position-relative">
            <input
              type={showPassword ? 'text' : 'password'}
              className="form-control-custom w-100 border-0 pe-5"
              placeholder="Min. 4 characters"
              value={formData.password}
              onChange={e => updateFormData({ password: e.target.value })}
            />
            <button
              type="button"
              className="position-absolute end-0 top-50 translate-middle-y me-2 btn btn-link p-0 border-0 text-muted"
              onClick={() => setShowPassword(p => !p)}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                {showPassword ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          </div>
        </div>

        <div className="col-12 col-md-6">
          <label className="fw-bold small d-block mb-1">Confirm Password <span className="text-danger">*</span></label>
          <div className="position-relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              className={`form-control-custom w-100 border-0 pe-5 ${!passwordsMatch ? 'border border-danger' : ''}`}
              placeholder="Repeat password"
              value={formData.confirmPassword}
              onChange={e => updateFormData({ confirmPassword: e.target.value })}
            />
            <button
              type="button"
              className="position-absolute end-0 top-50 translate-middle-y me-2 btn btn-link p-0 border-0 text-muted"
              onClick={() => setShowConfirm(p => !p)}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                {showConfirm ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          </div>
          {!passwordsMatch && (
            <p className="text-danger mt-1 mb-0" style={{ fontSize: '11px' }}>Passwords do not match</p>
          )}
        </div>

        <div className="col-12">
          <p className="text-muted mb-0" style={{ fontSize: '11px' }}>
            By creating an account you agree to our{' '}
            <a href="#" className="text-primary fw-semibold text-decoration-none">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-primary fw-semibold text-decoration-none">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </>
  )
}

export default StepFive
