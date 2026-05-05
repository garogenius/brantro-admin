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

const SelectField = ({ label, value, options, onChange, required }: { label: string, value: string, options: string[], onChange: (v: string) => void, required?: boolean }) => (
  <div className="col-12 col-md-6">
    <label className="fw-bold small d-block mb-1">{label}{required && <span className="text-danger ms-1">*</span>}</label>
    <div className="position-relative">
      <select className="form-control-custom w-100 border-0 appearance-none" style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }} value={value} onChange={e => onChange(e.target.value)}>
        <option value="">Select {label}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <span className="material-symbols-outlined position-absolute end-0 top-50 translate-middle-y me-2 text-muted" style={{ pointerEvents: 'none', fontSize: '18px' }}>expand_more</span>
    </div>
  </div>
)

/** Role-specific professional details — exactly 4 inputs per role */
const StepThree = ({ formData, updateFormData }: Props) => {
  const role = formData.role
  const NG_STATES = ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'FCT']

  const stepLabel: Record<string, string> = {
    INFLUENCER: 'Audience & Reach',
    ARTIST: 'Your Work',
    RADIO_STATION: 'Station Details',
    TV_STATION: 'Station Details',
    MEDIA_HOUSE: 'Media Details',
    HOST: 'Signage Details',
    PRODUCER: 'Production Details',
    TALENT_MANAGER: 'Management Details',
    CREATIVE: 'Portfolio & Skills',
    UGC_CREATOR: 'Availability & Portfolio',
  }

  return (
    <>

      <div className="row g-2">

        {/* ── INFLUENCER ── */}
        {role === 'INFLUENCER' && (
          <>
            <SelectField label="Audience Size" required value={formData.audienceSizeRange} options={['Under 10k', '10k - 50k', '50k - 100k', '100k - 500k', '500k - 1M', 'Above 1M']} onChange={v => updateFormData({ audienceSizeRange: v })} />
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Avg. Engagement Rate (%)</label>
              <input type="number" step="0.1" className="form-control-custom w-100 border-0" placeholder="e.g. 3.5"
                value={formData.averageEngagementRate} onChange={e => updateFormData({ averageEngagementRate: e.target.value })} />
            </div>
            <SelectField label="Availability" value={formData.availabilityType} options={['Full time', 'Part time', 'On demand', 'Contract', 'Campaign based']} onChange={v => updateFormData({ availabilityType: v })} />
            <SelectField label="Primary Language" value={formData.primaryLanguage} options={['English', 'Yoruba', 'Igbo', 'Hausa', 'Pidgin', 'French']} onChange={v => updateFormData({ primaryLanguage: v })} />
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Content Formats</label>
              <MultiSelectDropdown options={['Posts', 'Stories', 'Reels / Shorts', 'Live Streams', 'Podcasts', 'Blogs']} selected={formData.contentFormats} onChange={v => updateFormData({ contentFormats: v })} placeholder="Select formats..." />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Operating Regions</label>
              <MultiSelectDropdown options={['Lagos', 'Abuja', 'Port Harcourt', 'Kano', 'Ibadan', 'Nationwide']} selected={formData.operatingRegions} onChange={v => updateFormData({ operatingRegions: v })} placeholder="Select regions..." />
            </div>
          </>
        )}

        {/* ── ARTIST ── */}
        {role === 'ARTIST' && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Years of Experience</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 12"
                value={formData.yearsOfExperience} onChange={e => updateFormData({ yearsOfExperience: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Number of Productions</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 7"
                value={formData.numberOfProductions} onChange={e => updateFormData({ numberOfProductions: e.target.value })} />
            </div>
            <SelectField label="Availability" value={formData.availabilityType} options={['Full time', 'Part time', 'On demand', 'Contract', 'Campaign based']} onChange={v => updateFormData({ availabilityType: v })} />
            <SelectField label="Primary Language" value={formData.primaryLanguage} options={['English', 'Yoruba', 'Igbo', 'Hausa', 'Pidgin', 'French']} onChange={v => updateFormData({ primaryLanguage: v })} />
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Genres</label>
              <MultiSelectDropdown options={['Afrobeats', 'Hip Hop', 'R&B', 'Pop', 'Gospel', 'Comedy', 'Action', 'Drama', 'Romance']} selected={formData.genres} onChange={v => updateFormData({ genres: v })} placeholder="Select genres..." />
            </div>
          </>
        )}

        {/* ── RADIO STATION ── */}
        {role === 'RADIO_STATION' && (
          <>
            <SelectField label="Broadcast Band" value={formData.broadcastBand} options={['AM', 'FM', 'Online', 'DAB']} onChange={v => updateFormData({ broadcastBand: v })} />
            <SelectField label="Primary Language" value={formData.primaryLanguage} options={['English', 'Yoruba', 'Igbo', 'Hausa', 'Pidgin', 'French']} onChange={v => updateFormData({ primaryLanguage: v })} />
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">RC Number</label>
              <input className="form-control-custom w-100 border-0" placeholder="RC878807" value={formData.rcNumber} onChange={e => updateFormData({ rcNumber: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">TIN Number</label>
              <input className="form-control-custom w-100 border-0" placeholder="238273827302" value={formData.tinNumber} onChange={e => updateFormData({ tinNumber: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Content Focus</label>
              <MultiSelectDropdown options={['News', 'Sports', 'Religion', 'Entertainment', 'Politics', 'Education']} selected={formData.contentFocus} onChange={v => updateFormData({ contentFocus: v })} placeholder="Select focus areas..." />
            </div>
          </>
        )}

        {/* ── TV STATION ── */}
        {role === 'TV_STATION' && (
          <>
            <SelectField label="Broadcast Type" value={formData.broadcastType} options={['Terrestrial', 'Cable', 'Satellite', 'Online / Streaming']} onChange={v => updateFormData({ broadcastType: v })} />
            <SelectField label="Channel Type" value={formData.channelType} options={['Free-to-Air', 'Paid', 'Subscription']} onChange={v => updateFormData({ channelType: v })} />
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">RC Number</label>
              <input className="form-control-custom w-100 border-0" placeholder="RC8989722" value={formData.rcNumber} onChange={e => updateFormData({ rcNumber: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">TIN Number</label>
              <input className="form-control-custom w-100 border-0" placeholder="977787878788989" value={formData.tinNumber} onChange={e => updateFormData({ tinNumber: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Content Focus</label>
              <MultiSelectDropdown options={['News', 'Sports', 'Entertainment', 'Lifestyle', 'Business', 'Education']} selected={formData.contentFocus} onChange={v => updateFormData({ contentFocus: v })} placeholder="Select focus areas..." />
            </div>
          </>
        )}

        {/* ── MEDIA HOUSE ── */}
        {role === 'MEDIA_HOUSE' && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">RC Number</label>
              <input className="form-control-custom w-100 border-0" placeholder="RC7878620" value={formData.rcNumber} onChange={e => updateFormData({ rcNumber: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">TIN Number</label>
              <input className="form-control-custom w-100 border-0" placeholder="98378787878" value={formData.tinNumber} onChange={e => updateFormData({ tinNumber: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Media Types</label>
              <MultiSelectDropdown options={['TV', 'Radio', 'Print', 'Online', 'Outdoor']} selected={formData.mediaTypes} onChange={v => updateFormData({ mediaTypes: v })} placeholder="Select media types..." />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Content Focus</label>
              <MultiSelectDropdown options={['News', 'Lifestyle', 'Sports', 'Entertainment', 'Business', 'Education']} selected={formData.contentFocus} onChange={v => updateFormData({ contentFocus: v })} placeholder="Select focus areas..." />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Business Website</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="https://yourwebsite.com"
                value={formData.businessWebsite} onChange={e => updateFormData({ businessWebsite: e.target.value })} />
            </div>
          </>
        )}

        {/* ── HOST ── */}
        {role === 'HOST' && (
          <>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Signage Permit Number</label>
              <input className="form-control-custom w-100 border-0" placeholder="FCTA-LED-2025-009"
                value={formData.signagePermitNumber} onChange={e => updateFormData({ signagePermitNumber: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Business Website</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="https://yourwebsite.com"
                value={formData.businessWebsite} onChange={e => updateFormData({ businessWebsite: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">TIN Number <span className="text-muted small">(if Business)</span></label>
              <input className="form-control-custom w-100 border-0" placeholder="Optional" value={formData.tinNumber} onChange={e => updateFormData({ tinNumber: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">ID Number <span className="text-muted small">(if Business)</span></label>
              <input className="form-control-custom w-100 border-0" placeholder="Optional" value={formData.idNumber} onChange={e => updateFormData({ idNumber: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Years of Experience</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 5"
                value={formData.yearsOfExperience} onChange={e => updateFormData({ yearsOfExperience: e.target.value })} />
            </div>
          </>
        )}

        {/* ── PRODUCER / TALENT MANAGER ── */}
        {['PRODUCER', 'TALENT_MANAGER'].includes(role) && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">TIN Number</label>
              <input className="form-control-custom w-100 border-0" placeholder="414887" value={formData.tinNumber} onChange={e => updateFormData({ tinNumber: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Years of Experience</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 5"
                value={formData.yearsOfExperience} onChange={e => updateFormData({ yearsOfExperience: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">{role === 'PRODUCER' ? 'Number of Productions' : 'No. of Clients Managed'}</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 11"
                value={formData.numberOfProductions} onChange={e => updateFormData({ numberOfProductions: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Business Website</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="https://yourwebsite.com"
                value={formData.businessWebsite} onChange={e => updateFormData({ businessWebsite: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Service Types</label>
              <MultiSelectDropdown options={role === 'PRODUCER' ? ['Short film production', 'Movie production', 'Music video production', 'Youtube video production', 'Skits and comedy video documentary production', 'Web series production'] : ['Influencer Management', 'Artist Management', 'Brand Deals', 'Tours & Events', 'PR Management']} selected={formData.serviceTypes} onChange={v => updateFormData({ serviceTypes: v })} placeholder="Select service types..." />
            </div>
            {role === 'PRODUCER' && (
              <div className="col-12">
                <label className="fw-bold small d-block mb-1">Producer Specialization</label>
                <div className="position-relative">
                  <select className="form-control-custom w-100 border-0 appearance-none" style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                    value={formData.specialization} onChange={e => updateFormData({ specialization: e.target.value })}>
                    <option value="">Select Specialization</option>
                    {['Short film production', 'Movie production', 'Music video production', 'Youtube video production', 'Skits and comedy video documentary production', 'Web series', 'Social media video content', 'Brand and sponsored content'].map(s =>
                      <option key={s} value={s}>{s}</option>)}
                  </select>
                  <span className="material-symbols-outlined position-absolute end-0 top-50 translate-middle-y me-2 text-muted" style={{ pointerEvents: 'none', fontSize: '18px' }}>expand_more</span>
                </div>
              </div>
            )}
          </>
        )}

        {/* ── CREATIVE ── */}
        {role === 'CREATIVE' && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Years of Experience</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 7"
                value={formData.yearsOfExperience} onChange={e => updateFormData({ yearsOfExperience: e.target.value })} />
            </div>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Number of Projects</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 100"
                value={formData.numberOfProjects} onChange={e => updateFormData({ numberOfProjects: e.target.value })} />
            </div>
            <SelectField label="Availability" value={formData.availabilityType} options={['Full time', 'Part time', 'On demand', 'Contract', 'Campaign based']} onChange={v => updateFormData({ availabilityType: v })} />
            <SelectField label="Primary Language" value={formData.primaryLanguage} options={['English', 'Yoruba', 'Igbo', 'Hausa', 'Pidgin', 'French']} onChange={v => updateFormData({ primaryLanguage: v })} />
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Contact Phone</label>
              <input type="tel" className="form-control-custom w-100 border-0" placeholder="Optional"
                value={formData.contactPhone} onChange={e => updateFormData({ contactPhone: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Tools Highlight (Secondary)</label>
              <MultiSelectDropdown options={['Photoshop', 'Premiere', 'Illustrator', 'Figma', 'Procreate', 'DaVinci']} selected={formData.skills} onChange={v => updateFormData({ skills: v })} placeholder="Select tools..." />
            </div>
          </>
        )}

        {/* ── UGC CREATOR ── */}
        {role === 'UGC_CREATOR' && (
          <>
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Years of Experience</label>
              <input type="number" className="form-control-custom w-100 border-0" placeholder="e.g. 6"
                value={formData.yearsOfExperience} onChange={e => updateFormData({ yearsOfExperience: e.target.value })} />
            </div>
            <SelectField label="Availability" value={formData.availabilityType} options={['Full time', 'Part time', 'On demand', 'Contract', 'Campaign based']} onChange={v => updateFormData({ availabilityType: v })} />
            <SelectField label="Primary Language" value={formData.primaryLanguage} options={['English', 'Yoruba', 'Igbo', 'Hausa', 'Pidgin', 'French']} onChange={v => updateFormData({ primaryLanguage: v })} />
            <div className="col-12 col-md-6">
              <label className="fw-bold small d-block mb-1">Contact Phone</label>
              <input type="tel" className="form-control-custom w-100 border-0" placeholder="Optional"
                value={formData.contactPhone} onChange={e => updateFormData({ contactPhone: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Portfolio Link</label>
              <input type="url" className="form-control-custom w-100 border-0" placeholder="https://yourportfolio.com"
                value={formData.portfolioLink} onChange={e => updateFormData({ portfolioLink: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="fw-bold small d-block mb-1">Operating Regions <span className="text-muted small">(select all that apply)</span></label>
              <MultiSelectDropdown options={['Lagos', 'Abuja', 'Port Harcourt', 'Kano', 'Ibadan', 'Nationwide']} selected={formData.operatingRegions} onChange={v => updateFormData({ operatingRegions: v })} placeholder="Select operating regions..." />
            </div>
          </>
        )}

      </div>
    </>
  )
}

export default StepThree
