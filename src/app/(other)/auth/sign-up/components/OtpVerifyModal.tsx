'use client'
import React, { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { AuthAPI } from '@/lib/api/auth.api'

interface OtpVerifyModalProps {
  email: string
  onClose: () => void
}

const OtpVerifyModal = ({ email, onClose }: OtpVerifyModalProps) => {
  const router = useRouter()
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [countdown, setCountdown] = useState(60)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  // Focus first input on mount
  useEffect(() => {
    setTimeout(() => inputRefs.current[0]?.focus(), 100)
  }, [])

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) return
    const t = setTimeout(() => setCountdown(c => c - 1), 1000)
    return () => clearTimeout(t)
  }, [countdown])

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return
    const next = [...otp]
    next[index] = value
    setOtp(next)
    if (value && index < 5) inputRefs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace') {
      if (otp[index]) {
        const next = [...otp]
        next[index] = ''
        setOtp(next)
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!pasted.length) return
    const next = [...Array(6).fill('')]
    pasted.split('').forEach((d, i) => { next[i] = d })
    setOtp(next)
    const focusIdx = Math.min(pasted.length - 1, 5)
    setTimeout(() => inputRefs.current[focusIdx]?.focus(), 10)
  }

  const code = otp.join('')
  const isComplete = code.length === 6

  const handleVerify = async () => {
    if (!isComplete) return
    try {
      setLoading(true)
      await AuthAPI.verifyAccount({ identity: email, otp: code })
      toast.success('Account verified! Welcome to Sovereign.')
      router.push('/dashboard')
    } catch (err: any) {
      toast.error(err.message || 'Invalid OTP. Please try again.')
      // Clear OTP on error
      setOtp(['', '', '', '', '', ''])
      setTimeout(() => inputRefs.current[0]?.focus(), 100)
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    if (countdown > 0 || resending) return
    try {
      setResending(true)
      toast.success(`OTP resent to ${email}`)
      setCountdown(60)
      setOtp(['', '', '', '', '', ''])
      setTimeout(() => inputRefs.current[0]?.focus(), 100)
    } catch (err: any) {
      toast.error(err.message || 'Could not resend OTP')
    } finally {
      setResending(false)
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center otp-modal-backdrop"
        style={{ zIndex: 9999, padding: '1rem' }}
        onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      >
        {/* Modal Card */}
        <div className="otp-modal-card position-relative">
          {/* Close button */}
          <button
            onClick={onClose}
            className="otp-modal-close-btn position-absolute top-0 end-0 m-3 btn btn-link p-1 border-0 text-muted"
            aria-label="Close"
          >
            <span className="material-symbols-outlined">close</span>
          </button>

          {/* Icon */}
          <div className="otp-email-icon-wrap mx-auto mb-4">
            <span className="material-symbols-outlined fill otp-email-icon">mark_email_read</span>
          </div>

          {/* Header */}
          <h3 className="font-headline fw-bold mb-2 text-center">Verify your email</h3>
          <p className="text-muted text-center small mb-1">
            We sent a 6-digit code to
          </p>
          <p className="fw-bold text-center mb-4 text-primary" style={{ fontSize: '14px', wordBreak: 'break-all' }}>
            {email}
          </p>

          {/* OTP Inputs */}
          <div
            className="d-flex justify-content-center gap-2 mb-5"
            onPaste={handlePaste}
          >
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={el => { inputRefs.current[i] = el }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                className={`otp-input text-center fw-bold fs-4 border-0 ${digit ? 'otp-input--filled' : ''}`}
                disabled={loading}
              />
            ))}
          </div>

          {/* Verify Button */}
          <button
            onClick={handleVerify}
            disabled={!isComplete || loading}
            className="btn w-100 py-3 rounded-pill fw-bold d-flex align-items-center justify-content-center gap-2 mb-3"
            style={{ backgroundColor: '#ff6c2f', color: '#ffffff', border: 'none' }}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" style={{ color: '#ffffff' }}></span>
                <span style={{ color: '#ffffff' }}>Verifying...</span>
              </>
            ) : (
              <>
                <span style={{ color: '#ffffff' }}>Verify & Continue</span>
                <span className="material-symbols-outlined fs-5" style={{ color: '#ffffff' }}>verified</span>
              </>
            )}
          </button>

          {/* Resend */}
          <p className="text-center text-muted small">
            Didn&apos;t receive it?{' '}
            <button
              onClick={handleResend}
              disabled={countdown > 0 || resending}
              className="btn btn-link p-0 border-0 fw-bold small text-decoration-none"
              style={{ color: countdown > 0 ? '#aaa' : 'var(--sovereign-primary)' }}
            >
              {countdown > 0 ? `Resend in ${countdown}s` : resending ? 'Sending...' : 'Resend OTP'}
            </button>
          </p>

          <p className="text-center mt-3 mb-0 small text-muted" style={{ fontSize: '11px' }}>
            Check your spam folder if you don&apos;t see it within a minute.
          </p>
        </div>
      </div>

      <style jsx>{`
        .otp-modal-backdrop {
          background: rgba(0, 0, 0, 0.55);
          backdrop-filter: blur(6px);
          animation: fadeInBackdrop 0.2s ease;
        }

        @keyframes fadeInBackdrop {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .otp-modal-card {
          background: #fff;
          border-radius: 28px;
          padding: 2.5rem 2rem;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 32px 64px rgba(0, 31, 84, 0.18), 0 8px 24px rgba(0, 0, 0, 0.08);
          animation: slideUpCard 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes slideUpCard {
          from { opacity: 0; transform: translateY(32px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .otp-modal-close-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #f4f3fa !important;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s;
        }
        .otp-modal-close-btn:hover { background: #e8e7ef !important; }

        .otp-email-icon-wrap {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: linear-gradient(135deg, #dae2ff 0%, #b1c5ff 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .otp-email-icon {
          font-size: 36px;
          color: var(--sovereign-primary);
        }

        .otp-input {
          width: 52px;
          height: 60px;
          border-radius: 14px;
          background: #f4f3fa;
          outline: 2px solid transparent;
          transition: outline 0.15s ease, background 0.15s ease;
          caret-color: var(--sovereign-primary);
        }
        .otp-input:focus {
          outline: 2px solid var(--sovereign-primary);
          background: #fff;
        }
        .otp-input--filled {
          background: #fff;
          outline: 2px solid var(--sovereign-primary);
        }
        .otp-input:disabled {
          opacity: 0.6;
        }

        @media (max-width: 480px) {
          .otp-modal-card { padding: 2rem 1.25rem; }
          .otp-input { width: 44px; height: 54px; border-radius: 12px; }
        }
      `}</style>
    </>
  )
}

export default OtpVerifyModal
