'use client'
import React from 'react'
import logoDark from '@/assets/images/logo-dark.png'
import welcomeBg from '@/assets/images/signin-bg.png'
import Image from 'next/image'
import Link from 'next/link'

import { SignupRole } from '@/hooks/useSignUp'

export interface OnboardingLayoutProps {
  children: React.ReactNode;
  step: number;
  totalSteps: number;
  nextStep?: () => void;
  prevStep?: () => void;
  isNextDisabled?: boolean;
  showNext?: boolean;
  loading?: boolean;
  role?: SignupRole | "";
}

const OnboardingLayout = ({ 
  children, 
  step, 
  totalSteps,
  nextStep, 
  prevStep, 
  isNextDisabled, 
  showNext = true, 
  loading = false, 
  role = "" 
}: OnboardingLayoutProps) => {
  const images = [
    welcomeBg.src,
    '/influencer.webp',
    '/artist.jpg',
    '/host.jpg',
    '/producer.webp',
  ]

  const roleTexts: Record<string, { title: string; description: string; image: string }> = {
    INFLUENCER: { 
      title: 'Amplify Your Reach.', 
      description: "As an Influencer on Brantro, you'll connect with premium brands and monetize your audience seamlessly.",
      image: '/influencer.webp'
    },
    ARTIST: { 
      title: 'Showcase Your Craft.', 
      description: "Join Brantro to collaborate with global brands and let your creative portfolio shine.",
      image: '/artist.jpg'
    },
    RADIO_STATION: { 
      title: 'Manage The Airwaves.', 
      description: "Control your traditional audio advertising inventories efficiently on Brantro.",
      image: '/radio.jpg'
    },
    TV_STATION: { 
      title: 'Broadcast Excellence.', 
      description: "Manage prime-time segments and digital broadcast visuals on Brantro's marketplace.",
      image: '/tv.avif'
    },
    MEDIA_HOUSE: { 
      title: 'Centralized Media Management.', 
      description: "Experience bulk management for agencies representing multiple outlets on Brantro.",
      image: '/media.jpg'
    },
    HOST: { 
      title: 'Manage Outdoor Advertising.', 
      description: "List and manage your billboards, wall drapes, digital screens, and vehicle advertising securely on Brantro.",
      image: '/host.jpg'
    },
    PRODUCER: { 
      title: 'Behind the Scenes Magic.', 
      description: "Manage technical assets and production capabilities clearly on Brantro.",
      image: '/producer.webp'
    },
    TALENT_MANAGER: { 
      title: 'Optimize Careers.', 
      description: "Oversee and scale the careers of multiple influencers and artists on Brantro.",
      image: '/media.jpg'
    },
    UGC_CREATOR: { 
      title: 'Authentic Campaigns.', 
      description: "Leverage your user-generated content for authentic ad campaigns on Brantro.",
      image: '/ugc.jpeg'
    },
    CREATIVE: { 
      title: 'Design & Produce.', 
      description: "Provide specialized design, writing, and production skills to brands on Brantro.",
      image: '/creative.webp'
    }
  }

  const defaultText = { 
    title: 'Welcome to Brantro.', 
    description: "Join Nigeria's first centralized digital marketplace to supercharge your media business.",
    image: images[step > 0 ? step - 1 : 0]
  }
  const currentText = (step > 1 && role && roleTexts[role]) ? roleTexts[role] : defaultText

  return (
    <div className="onboarding-page overflow-hidden">
      {/* Mobile Header */}
      <header className="fixed-top d-lg-none bg-white border-bottom px-4 py-3 z-index-100 shadow-sm">
        <div className="d-flex justify-content-between align-items-center">
          <div className="auth-logo">
            <Link href="/dashboard" className="logo-dark">
              <Image src={logoDark} height={20} alt="logo dark" />
            </Link>
          </div>
          <div className="d-flex align-items-center" style={{ width: '120px' }}>
            <div key={`mobile-progress-${totalSteps}`} className="d-flex gap-1 w-100">
              {new Array(totalSteps || 5).fill(0).map((_, i) => {
                const stepNum = i + 1;
                return (
                  <div 
                    key={`mobile-step-${stepNum}`} 
                    className="flex-grow-1 rounded-pill" 
                    style={{ 
                      height: '3px', 
                      backgroundColor: stepNum <= step ? '#FD5E09' : '#E0E4EC',
                      transition: 'all 0.3s ease'
                    }}
                  ></div>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <main className="d-flex vw-100 m-0 p-0 pt-lg-0 min-vh-100">
        {/* Left Side Section */}
        <section className="col-12 col-lg-6 bg-white d-flex flex-column h-100vh position-relative overflow-hidden">
          {/* Main Scrollable Content */}
          <div className="flex-grow-1 overflow-auto px-4 px-md-5 px-lg-6 py-2 pt-lg-4" style={{ scrollbarWidth: 'none' }}>
            <header className="d-flex align-items-center justify-content-between mb-3 mt-lg-0 mt-3 pt-1 pt-lg-0">
              <div className="auth-logo d-none d-lg-block">
                <Link href="/dashboard" className="logo-dark">
                  <Image src={logoDark} height={24} alt="logo dark" />
                </Link>
              </div>
              <div className="d-none d-lg-flex flex-column align-items-lg-end w-100 w-lg-auto">
                <span className="small fw-bold text-muted mb-2 d-lg-block d-none">Step {step} of {totalSteps}: Setup Guide</span>
                <div key={`progress-${totalSteps}`} className="d-flex gap-2" style={{ width: '100%', maxWidth: '160px' }}>
                  {new Array(totalSteps || 5).fill(0).map((_, i) => {
                    const stepNum = i + 1;
                    return (
                      <div 
                        key={`step-${stepNum}`} 
                        className="flex-grow-1 rounded-pill" 
                        style={{ 
                          height: '4px', 
                          backgroundColor: stepNum <= step ? '#FD5E09' : '#E0E4EC',
                          opacity: stepNum <= step ? 1 : 0.5,
                          transition: 'all 0.3s ease'
                        }}
                      ></div>
                    );
                  })}
                </div>
              </div>
            </header>

            <div className="my-auto w-100 mx-auto pb-2" style={{ maxWidth: '640px' }}>
              {children}
            </div>
          </div>

          {/* Persistent Action Footer */}
          <div className="row g-2 bg-white border-top px-4 px-md-5 px-lg-6 py-2 mt-auto shadow-lg-mobile" style={{ zIndex: 50 }}>
            <div className="d-flex align-items-center justify-content-between w-100 gap-3">
              <button 
                key="back-btn"
                onClick={prevStep}
                className="btn fw-bold px-3 px-lg-5 d-flex align-items-center justify-content-center"
                style={{ backgroundColor: '#E9EBF2', color: '#4A5568', minHeight: '36px', borderRadius: '50px', border: 'none' }}
              >
                <span className="small">{step === 1 ? 'Save Draft' : 'Back'}</span>
              </button>
              
              {showNext && (
                <button 
                  key="next-btn"
                  onClick={nextStep}
                  disabled={isNextDisabled || loading}
                  className="btn px-3 px-lg-5 shadow-sm d-flex align-items-center justify-content-center gap-2 fw-bold text-white border-0"
                  style={{ minHeight: '36px', backgroundColor: '#FD5E09', borderRadius: '50px' }}
                >
                  {loading ? (
                    <React.Fragment key="loading-state">
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" style={{ color: '#ffffff' }}></span>
                      <span className="x-small" style={{ color: '#ffffff', fontSize: '11px' }}>Processing...</span>
                    </React.Fragment>
                  ) : (
                    <span key="continue-text" className="small fw-bold text-white" style={{ color: '#ffffff' }}>
                      {step === (totalSteps || 5) ? 'Finish' : 'Continue'}
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Right Side Section - Restored Design */}
        <section className="d-none d-lg-block col-lg-6 h-100vh position-relative overflow-hidden">
          <div className="position-absolute inset-0 z-0 h-100 w-100">
            {currentText.image && (
              <img alt="Sidebar" className="w-100 h-100 object-fit-cover" src={currentText.image} />
            )}
          </div>
          
          <div 
            className="position-absolute inset-0 z-1 flex-column d-flex justify-content-end p-5 p-lg-6"
            style={{
              background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.4) 50%, transparent 100%)',
              backdropFilter: 'none'
            }}
          >
            <div className="max-w-md mb-4" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.4)' }}>
              <div className="w-16 h-1 mb-4 bg-tertiary-fixed-dim rounded-full" style={{ width: '64px', height: '4px' }}></div>
              <h2 className="font-headline display-3 fw-bolder text-white mb-4 tracking-tight line-height-1-1">
                {currentText.title}
              </h2>
              <p className="fs-4 text-white opacity-90 font-medium leading-relaxed">
                {currentText.description}
              </p>
            </div>

            {/* Decorative Elements Restored */}
            <div className="d-flex gap-3 mt-4">
              <div className="px-4 py-2 rounded-xl bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-10 d-flex align-items-center gap-2">
                <div className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: 'var(--sovereign-tertiary-fixed-dim)' }}></div>
                <span className="text-white small fw-semibold tracking-wider text-uppercase">Real-time Analytics</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-10 d-flex align-items-center gap-2">
                <div className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: 'var(--sovereign-primary-fixed-dim)' }}></div>
                <span className="text-white small fw-semibold tracking-wider text-uppercase">Global Reach</span>
              </div>
            </div>
            
            <div className="position-absolute top-0 end-0 translate-middle-y translate-middle-x w-50 h-50 rounded-circle z-0"
              style={{ backgroundColor: 'rgba(104, 31, 0, 0.2)', filter: 'blur(120px)' }}
            ></div>
          </div>
        </section>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .inset-0 { position: absolute; top: 0; right: 0; bottom: 0; left: 0; }
        .h-100vh { height: 100vh; }
        .line-height-1-1 { line-height: 1.1; }
        .backdrop-blur-md { backdrop-filter: blur(4px); }
        .glass-overlay {
          background: linear-gradient(180deg, transparent 0%, rgba(5, 28, 73, 0.05) 100%);
          backdrop-filter: none;
        }
        .max-w-md h2, .max-w-md p {
          text-shadow: 0 2px 10px rgba(0,0,0,0.2);
        }
        .p-lg-6 { padding: 5rem !important; }
        @media (max-width: 991.98px) {
          .shadow-lg-mobile { box-shadow: 0 -10px 25px rgba(0,0,0,0.05) !important; }
        }
      `}} />
    </div>
  )
}

export default OnboardingLayout
