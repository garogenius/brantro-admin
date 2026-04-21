'use client'
import React from 'react'
import Image from 'next/image'
import { SignupFormData, SignupRole } from '@/hooks/useSignUp'

interface StepOneProps {
  formData: SignupFormData
  updateFormData: (data: Partial<SignupFormData>) => void
}

const accountTypes: { id: SignupRole; label: string; description: string; icon: string; color: string }[] = [
  {
    id: 'INFLUENCER',
    label: 'Influencer',
    description: 'Grow your personal brand and collaborate with global agencies.',
    icon: '/icons/icons8-influencer-64.png',
    color: '#dae2ff',
  },
  {
    id: 'ARTIST',
    label: 'Artist',
    description: 'Monetize your creativity and manage licensing rights.',
    icon: '/icons/icons8-musician-male-100.png',
    color: '#ffdfd2',
  },
  {
    id: 'RADIO_STATION',
    label: 'Radio Station',
    description: 'Digital ad insertion and audience analytics for audio.',
    icon: '/icons/icons8-radio-station-94.png',
    color: '#dae2ff',
  },
  {
    id: 'TV_STATION',
    label: 'TV Station',
    description: 'Manage program-based advertising and live stream spots.',
    icon: '/icons/icons8-tv-100.png',
    color: '#dae2ff',
  },
  {
    id: 'MEDIA_HOUSE',
    label: 'Media House',
    description: 'Enterprise-grade network management and inventory control.',
    icon: '/icons/icons8-media-48.png',
    color: '#ffdfd2',
  },
  {
    id: 'HOST',
    label: 'Host',
    description: 'Connect with sponsors for podcasts and live events.',
    icon: '/icons/icons8-owner-100.png',
    color: '#dae2ff',
  },
  {
    id: 'PRODUCER',
    label: 'Producer',
    description: 'Secure funding and distribute high-impact content.',
    icon: '/icons/icons8-documentary-94.png',
    color: '#dae2ff',
  },
  {
    id: 'TALENT_MANAGER',
    label: 'Talent Manager',
    description: 'Oversee multiple rosters and track collective earnings.',
    icon: '/icons/icons8-manager-100.png',
    color: '#ffdfd2',
  },
  {
    id: 'UGC_CREATOR',
    label: 'UGC Creator',
    description: 'Produce authentic reviews and creative ad campaigns.',
    icon: '/icons/icons8-creator-64.png',
    color: '#dae2ff',
  },
  {
    id: 'CREATIVE',
    label: 'Creative',
    description: 'Provide specialized design, writing, and production skills to brands.',
    icon: '/icons/icons8-web-designer-48.png',
    color: '#ffdfd2',
  },
]

const StepOne = ({ formData, updateFormData }: StepOneProps) => {
  return (
    <>
      <div className="mb-4 text-center text-lg-start">
        <div className="d-inline-block px-3 py-1 rounded-pill bg-primary bg-opacity-10 text-primary small fw-bold mb-3 d-lg-none">ONBOARDING</div>
        <h2 className="font-headline fs-1 fw-bold mb-1 tracking-tight text-dark">How will you partner with us?</h2>
        <p className="text-muted small">Choose the path that best fits your business operations.</p>
      </div>

      <div className="row g-3 pb-5">
        {accountTypes.map((type) => {
          const isActive = formData.role === type.id
          return (
            <div key={type.id} className="col-6 col-lg-4">
              <button
                onClick={() => updateFormData({ role: type.id })}
                className={`w-100 rounded-4 border-0 position-relative p-3 d-flex flex-column align-items-center justify-content-center text-center transition-all ${
                  isActive ? 'shadow-lg' : ''
                }`}
                style={{
                  backgroundColor: isActive ? '#051C49' : '#F1F4F9',
                  color: isActive ? '#ffffff' : '#334155',
                  border: isActive ? '2px solid #FD5E09' : '2px solid transparent',
                  minHeight: '125px',
                  borderRadius: '16px'
                }}
              >
                {/* Radio Indicator Top Right */}
                <div 
                  className="position-absolute" 
                  style={{ 
                    top: '12px', 
                    right: '12px', 
                    width: '16px', 
                    height: '16px', 
                    borderRadius: '50%', 
                    border: isActive ? '4px solid #ffffff' : '1.5px solid #CBD5E1',
                    backgroundColor: isActive ? '#051C49' : 'transparent',
                    boxShadow: isActive ? '0 0 0 1px #FD5E09' : 'none'
                  }}
                ></div>

                {/* Icon Box Centered */}
                <div
                  className="d-flex align-items-center justify-content-center mb-2"
                  style={{
                    width: '48px',
                    height: '48px',
                    backgroundColor: type.color,
                    borderRadius: '12px'
                  }}
                >
                  <img src={type.icon} alt={type.label} width={24} height={24} />
                </div>

                {/* Label Below Icon */}
                <h6 className={`font-headline fw-bold mb-0 ${isActive ? 'text-white' : ''}`} style={{ fontSize: '13px' }}>{type.label}</h6>
              </button>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default StepOne
