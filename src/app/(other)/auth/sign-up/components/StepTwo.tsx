'use client'
import React from 'react'
import { SignupFormData } from '@/hooks/useSignUp'
import ReactSelect from 'react-select'

interface Props {
  formData: SignupFormData
  updateFormData: (data: Partial<SignupFormData>) => void
}

const MANAGEMENT_TYPES = ['SELF', 'MANAGED']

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

/** Exactly 4 fields per role — Identity / Core Info */
const StepTwo = ({ formData, updateFormData }: Props) => {
  const role = formData.role

  return (
    <>
      <div className="mb-2">
        <h2 className="font-headline fs-2 fw-bold mb-1 tracking-tight">Professional Profile</h2>
        <p className="text-muted small">Help us understand your business and reach on the platform.</p>
      </div>

      <div className="row g-2">

        {/* ── INFLUENCER ── */}
        {role === 'INFLUENCER' && (
          <>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Display Name <span className="text-danger">*</span></label>
              <input className="form-control-custom w-100 border-0" placeholder="e.g. Alex Creator"
                value={formData.displayName} onChange={e => updateFormData({ displayName: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Primary Platform <span className="text-danger">*</span></label>
              <div className="position-relative">
                <select className="form-control-custom w-100 border-0 appearance-none" style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                  value={formData.primaryPlatform} onChange={e => updateFormData({ primaryPlatform: e.target.value })}>
                  <option value="">Select Platform</option>
                  {['Instagram', 'TikTok', 'YouTube', 'X / Twitter', 'Facebook', 'Twitch', 'LinkedIn', 'Snapchat'].map(p =>
                    <option key={p} value={p}>{p}</option>)}
                </select>
                <span className="material-symbols-outlined position-absolute end-0 top-50 translate-middle-y me-2 text-muted" style={{ pointerEvents: 'none', fontSize: '18px' }}>expand_more</span>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Niche <span className="text-danger">*</span></label>
              <input className="form-control-custom w-100 border-0" placeholder="e.g. Financial Tips"
                value={formData.niche} onChange={e => updateFormData({ niche: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Content Category</label>
              <div className="position-relative">
                <select className="form-control-custom w-100 border-0 appearance-none" style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                  value={formData.contentCategory} onChange={e => updateFormData({ contentCategory: e.target.value })}>
                  <option value="">Select Category</option>
                  {['Technology', 'Fashion', 'Finance', 'Gaming', 'Lifestyle', 'Health', 'Sports', 'Entertainment', 'Food', 'Travel'].map(c =>
                    <option key={c} value={c}>{c}</option>)}
                </select>
                <span className="material-symbols-outlined position-absolute end-0 top-50 translate-middle-y me-2 text-muted" style={{ pointerEvents: 'none', fontSize: '18px' }}>expand_more</span>
              </div>
            </div>
          </>
        )}

        {/* ── ARTIST ── */}
        {role === 'ARTIST' && (
          <>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Stage Name <span className="text-danger">*</span></label>
              <input className="form-control-custom w-100 border-0" placeholder="e.g. Big Zee"
                value={formData.stageName} onChange={e => updateFormData({ stageName: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Primary Profession <span className="text-danger">*</span></label>
              <input className="form-control-custom w-100 border-0" placeholder="e.g. Actor, Musician"
                value={formData.primaryProfession} onChange={e => updateFormData({ primaryProfession: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Specialization</label>
              <input className="form-control-custom w-100 border-0" placeholder="e.g. Film Acting"
                value={formData.specialization} onChange={e => updateFormData({ specialization: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Management Type</label>
              <div className="d-flex gap-3 mt-1">
                {MANAGEMENT_TYPES.map(m => (
                  <button key={m} type="button"
                    onClick={() => updateFormData({ managementType: m as 'SELF' | 'MANAGED' })}
                    className={`btn rounded-pill px-4 py-2 border-1 flex-grow-1 ${formData.managementType === m ? 'fw-bold' : 'btn-outline-secondary text-muted'}`}
                    style={{ fontSize: '12px', backgroundColor: formData.managementType === m ? '#ff6c2f' : 'transparent', color: formData.managementType === m ? '#ffffff' : '', borderColor: formData.managementType === m ? '#ff6c2f' : '' }}>
                    {m === 'SELF' ? 'Self-Managed' : 'I Have a Manager'}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ── RADIO / TV / MEDIA HOUSE ── */}
        {['RADIO_STATION', 'TV_STATION', 'MEDIA_HOUSE'].includes(role) && (
          <>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">
                {role === 'RADIO_STATION' ? 'Radio Station Name' : role === 'TV_STATION' ? 'TV Station Name' : 'Media House Name'} <span className="text-danger">*</span>
              </label>
              <input className="form-control-custom w-100 border-0" 
                placeholder={`e.g. ${role === 'RADIO_STATION' ? 'Cool FM' : role === 'TV_STATION' ? 'Channels TV' : 'Pulse Media'}`}
                value={formData.businessName} onChange={e => updateFormData({ businessName: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Business Address</label>
              <input className="form-control-custom w-100 border-0" placeholder="Physical business address"
                value={formData.businessAddress} onChange={e => updateFormData({ businessAddress: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Contact Phone</label>
              <input type="tel" className="form-control-custom w-100 border-0" placeholder="07019085246803"
                value={formData.contactPhone} onChange={e => updateFormData({ contactPhone: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Business Website</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="https://yourbusiness.com"
                value={formData.businessWebsite} onChange={e => updateFormData({ businessWebsite: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">RC Number</label>
              <input className="form-control-custom w-100 border-0" placeholder="e.g. RC123456"
                value={formData.rcNumber} onChange={e => updateFormData({ rcNumber: e.target.value })} />
            </div>
          </>
        )}

        {/* ── HOST ── */}
        {role === 'HOST' && (
          <>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Host / Venue Name <span className="text-danger">*</span></label>
              <input className="form-control-custom w-100 border-0" placeholder="e.g. Grand Plaza Hub"
                value={formData.businessName} onChange={e => updateFormData({ businessName: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Industry</label>
              <div className="position-relative">
                <select className="form-control-custom w-100 border-0 appearance-none" style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                  value={formData.industry} onChange={e => updateFormData({ industry: e.target.value })}>
                  <option value="">Select Industry</option>
                  {['Outdoor Advertising', 'Digital Advertising', 'Events', 'Radio', 'TV', 'Print'].map(i =>
                    <option key={i} value={i}>{i}</option>)}
                </select>
                <span className="material-symbols-outlined position-absolute end-0 top-50 translate-middle-y me-2 text-muted" style={{ pointerEvents: 'none', fontSize: '18px' }}>expand_more</span>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Telephone Number</label>
              <input type="tel" className="form-control-custom w-100 border-0" placeholder="08056789012"
                value={formData.telephoneNumber} onChange={e => updateFormData({ telephoneNumber: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Business Address</label>
              <input className="form-control-custom w-100 border-0" placeholder="Plot 24 Aminu Kano Crescent"
                value={formData.businessAddress} onChange={e => updateFormData({ businessAddress: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Signage Permit Number</label>
              <input className="form-control-custom w-100 border-0" placeholder="Optional"
                value={formData.signagePermitNumber} onChange={e => updateFormData({ signagePermitNumber: e.target.value })} />
            </div>
          </>
        )}

        {/* ── PRODUCER / TALENT MANAGER ── */}
        {['PRODUCER', 'TALENT_MANAGER'].includes(role) && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Account Type <span className="text-danger">*</span></label>
              <div className="d-flex gap-2 mt-1">
                {['INDIVIDUAL', 'BUSINESS'].map(a => (
                  <button key={a} type="button"
                    onClick={() => updateFormData({ accountType: a as 'INDIVIDUAL' | 'BUSINESS' })}
                    className={`btn rounded-pill px-3 py-2 border-1 flex-grow-1 ${formData.accountType === a ? 'fw-bold' : 'btn-outline-secondary text-muted'}`}
                    style={{ fontSize: '12px', backgroundColor: formData.accountType === a ? '#ff6c2f' : 'transparent', color: formData.accountType === a ? '#ffffff' : '', borderColor: formData.accountType === a ? '#ff6c2f' : '' }}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
            {formData.accountType === 'BUSINESS' ? (
              <div className="col-12 col-md-6">
                <label className="fw-bold small d-block mb-1">
                  {role === 'PRODUCER' ? 'Production Company Name' : 'Agency / Management Name'} <span className="text-danger">*</span>
                </label>
                <input className="form-control-custom w-100 border-0" 
                  placeholder={`e.g. ${role === 'PRODUCER' ? 'Universal Studios' : 'Elite Talents'}`}
                  value={formData.businessName} onChange={e => updateFormData({ businessName: e.target.value })} />
              </div>
            ) : (
              <div className="col-12 col-md-6">
                <label className="fw-bold small d-block mb-1">Full Name <span className="text-danger">*</span></label>
                <input className="form-control-custom w-100 border-0" placeholder="e.g. Mason Watts"
                  value={formData.displayName} onChange={e => updateFormData({ displayName: e.target.value })} />
              </div>
            )}
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">ID Type</label>
              <div className="position-relative">
                <select className="form-control-custom w-100 border-0 appearance-none" style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                  value={formData.idType} onChange={e => updateFormData({ idType: e.target.value })}>
                  <option value="">Select ID Type</option>
                  {['CAC', 'NIN', 'BVN', 'Passport', 'Driver License'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <span className="material-symbols-outlined position-absolute end-0 top-50 translate-middle-y me-2 text-muted" style={{ pointerEvents: 'none', fontSize: '18px' }}>expand_more</span>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">ID Number</label>
              <input className="form-control-custom w-100 border-0" placeholder="RC7878988"
                value={formData.idNumber} onChange={e => updateFormData({ idNumber: e.target.value })} />
            </div>
          </>
        )}

        {/* ── CREATIVE ── */}
        {role === 'CREATIVE' && (
          <>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Display Name <span className="text-danger">*</span></label>
              <input className="form-control-custom w-100 border-0" placeholder="e.g. John Creates"
                value={formData.displayName} onChange={e => updateFormData({ displayName: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Creative Type <span className="text-danger">*</span></label>
              <div className="position-relative">
                <select className="form-control-custom w-100 border-0 appearance-none" style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                  value={formData.creativeType} onChange={e => updateFormData({ creativeType: e.target.value })}>
                  <option value="">Select Type</option>
                  {['Graphic Designer', 'Photographer', 'Videographer', 'Animator', 'Copywriter', 'Social Media Manager'].map(t =>
                    <option key={t} value={t}>{t}</option>)}
                </select>
                <span className="material-symbols-outlined position-absolute end-0 top-50 translate-middle-y me-2 text-muted" style={{ pointerEvents: 'none', fontSize: '18px' }}>expand_more</span>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Specialization</label>
              <input className="form-control-custom w-100 border-0" placeholder="e.g. Advertising & Marketing"
                value={formData.specialization} onChange={e => updateFormData({ specialization: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Tools Used</label>
              <MultiSelectDropdown options={['Adobe Photoshop', 'Figma', 'Sketch', 'Premiere Pro', 'DaVinci Resolve', 'Illustrator', 'After Effects']}
                selected={formData.toolsUsed}
                onChange={v => updateFormData({ toolsUsed: v })}
                placeholder="Select tools..." />
            </div>
          </>
        )}

        {/* ── UGC CREATOR ── */}
        {role === 'UGC_CREATOR' && (
          <>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Display Name <span className="text-danger">*</span></label>
              <input className="form-control-custom w-100 border-0" placeholder="e.g. Keely Creates"
                value={formData.displayName} onChange={e => updateFormData({ displayName: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Content Style</label>
              <MultiSelectDropdown options={['Product Reviews', 'Testimonials', 'Unboxings', 'How-To', 'Day in the Life', 'Brand Storytelling']}
                selected={formData.contentStyle}
                onChange={v => updateFormData({ contentStyle: v })}
                placeholder="Select content styles..." />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Niches</label>
              <MultiSelectDropdown options={['Fashion', 'Finance & Business', 'Tech & Gadgets', 'Health & Wellness', 'Food & Cooking', 'Beauty', 'Travel', 'Parenting']}
                selected={formData.niches}
                onChange={v => updateFormData({ niches: v })}
                placeholder="Select niches..." />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Content Formats</label>
              <MultiSelectDropdown options={['Short Videos', 'Long Videos', 'Voice Over', 'Images', 'Testimonials']}
                selected={formData.contentFormats}
                onChange={v => updateFormData({ contentFormats: v })}
                placeholder="Select formats..." />
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default StepTwo
