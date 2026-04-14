'use client'
import React from 'react'
import { SignupFormData } from '@/hooks/useSignUp'
import ReactSelect from 'react-select'

interface Props {
  formData: SignupFormData
  updateFormData: (data: Partial<SignupFormData>) => void
}

const MultiSelectDropdown = ({ options, selected, onChange, placeholder }: { options: string[], selected: string[], onChange: (v: string[]) => void, placeholder: string }) => {
  const formattedOptions = options.map(o => ({ label: o, value: o }))
  const selectedOptions = selected.map(o => ({ label: o, value: o }))
  return (
    <ReactSelect
      isMulti
      options={formattedOptions}
      value={selectedOptions}
      onChange={(vals: any) => onChange((vals || []).map((v: any) => v.value))}
      classNamePrefix="react-select"
      placeholder={placeholder}
      styles={{ control: (base) => ({ ...base, minHeight: '44px', borderRadius: '8px', border: 'none', backgroundColor: '#f4f5f9' }) }}
    />
  )
}

/** Step 4 — Portfolio & Reach: exactly 4 optional fields, role-aware */
const StepFour = ({ formData, updateFormData }: Props) => {
  const role = formData.role
  const showPortfolio = ['INFLUENCER', 'ARTIST', 'PRODUCER', 'TALENT_MANAGER', 'CREATIVE'].includes(role)
  const showAudienceSize = ['RADIO_STATION', 'TV_STATION', 'MEDIA_HOUSE'].includes(role)
  const showRegions = ['RADIO_STATION', 'TV_STATION', 'MEDIA_HOUSE'].includes(role)
  const showYearsOp = ['RADIO_STATION', 'TV_STATION', 'MEDIA_HOUSE'].includes(role)

  const NG_STATES = ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'FCT']

  const audienceLabel =
    role === 'RADIO_STATION' ? 'Avg. Daily Listenership' :
    role === 'TV_STATION' ? 'Avg. Daily Viewership' :
    'Est. Monthly Reach'

  return (
    <>

      <div className="row g-2">

        {/* Portfolio Link */}
        {showPortfolio && (
          <div className="col-12 col-md-6">
            <label className="fw-bold small d-block mb-1">Portfolio / Work Link</label>
            <input type="url" className="form-control-custom w-100 border-0" 
              placeholder="e.g. https://portfolio.com"
              value={formData.portfolioLink}
              onChange={e => updateFormData({ portfolioLink: e.target.value })} />
          </div>
        )}

        {/* Audience / Viewership size for broadcast roles */}
        {showAudienceSize && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">{audienceLabel}</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 500000"
                value={formData.audienceSize} onChange={e => updateFormData({ audienceSize: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Years of Operation</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 5"
                value={formData.yearsOfExperience} onChange={e => updateFormData({ yearsOfExperience: e.target.value })} />
            </div>
          </>
        )}

        {/* Operating Regions — broadcast/media */}
        {showRegions && (
          <div className="col-12">
            <label className="fw-bold small d-block mb-1">Operating Regions</label>
            <MultiSelectDropdown options={NG_STATES} selected={formData.operatingRegions} onChange={v => updateFormData({ operatingRegions: v })} placeholder="Select operating regions..." />
          </div>
        )}

        {/* Portfolio for UGC — already shown in step 3, show social links here */}
        {role === 'UGC_CREATOR' && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Instagram Handle</label>
              <input className="form-control-custom w-100 border-0" placeholder="@yourhandle"
                value={formData.primaryPlatform} onChange={e => updateFormData({ primaryPlatform: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">TikTok / YouTube Link</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="https://tiktok.com/@you"
                value={formData.businessWebsite} onChange={e => updateFormData({ businessWebsite: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Avg. Monthly Views</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 50000"
                value={formData.audienceSize} onChange={e => updateFormData({ audienceSize: e.target.value })} />
            </div>
          </>
        )}

        {/* Influencer extras */}
        {role === 'INFLUENCER' && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Instagram Handle</label>
              <input className="form-control-custom w-100 border-0" placeholder="@yourhandle"
                value={formData.primaryPlatform} onChange={e => updateFormData({ primaryPlatform: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">TikTok Handle</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="@tiktok_username"
                value={formData.businessWebsite} onChange={e => updateFormData({ businessWebsite: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">YouTube Link</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="Optional"
                value={formData.rcNumber} onChange={e => updateFormData({ rcNumber: e.target.value })} />
            </div>
          </>
        )}

        {/* Artist / Producer / Creative extras */}
        {['ARTIST', 'PRODUCER', 'TALENT_MANAGER', 'CREATIVE'].includes(role) && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Business Website</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="https://yourwebsite.com"
                value={formData.businessWebsite} onChange={e => updateFormData({ businessWebsite: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Instagram Link</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="Optional" />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Twitter/X Link</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="Optional" />
            </div>
          </>
        )}

        {/* Broadcast Extras */}
        {['RADIO_STATION', 'TV_STATION', 'MEDIA_HOUSE'].includes(role) && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Social Media - Twitter</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="Link" />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Social Media - Facebook</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="Link" />
            </div>
          </>
        )}

        {/* Host extras */}
        {role === 'HOST' && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Referral ID</label>
              <input className="form-control-custom w-100 border-0" placeholder="Optional referral code" value="" onChange={() => {}} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Years of Activity</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 5"
                value={formData.yearsOfExperience} onChange={e => updateFormData({ yearsOfExperience: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Social Hub Link</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="Optional" />
            </div>
          </>
        )}

      </div>
    </>
  )
}

export default StepFour
