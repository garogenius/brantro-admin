'use client'
import useSignUp from '@/hooks/useSignUp'
import OnboardingLayout from './components/OnboardingLayout'
import StepOne from './components/StepOne'
import StepTwo from './components/StepTwo'
import StepThree from './components/StepThree'
import StepFour from './components/StepFour'
import StepFive from './components/StepFive'
import OtpVerifyModal from './components/OtpVerifyModal'

const SignUpPage = () => {
  const {
    step, nextStep, prevStep,
    formData, updateFormData,
    loading, handleSubmit,
    isNextDisabled,
    showOtpModal, setShowOtpModal,
    totalSteps
  } = useSignUp()

  return (
    <>
      <OnboardingLayout
        step={step}
        totalSteps={totalSteps}
        nextStep={step === totalSteps ? handleSubmit : nextStep} 
        prevStep={prevStep}
        isNextDisabled={isNextDisabled}
        loading={loading}
        role={formData.role}
      >
        {step === 1 && <StepOne formData={formData} updateFormData={updateFormData} />}
        
        {step === 2 && (
          <div className="d-flex flex-column gap-2">
            <StepTwo formData={formData} updateFormData={updateFormData} />
            <StepThree formData={formData} updateFormData={updateFormData} />
            <StepFour formData={formData} updateFormData={updateFormData} />
          </div>
        )}

        {step === 3 && (
          <StepFive formData={formData} updateFormData={updateFormData} />
        )}
      </OnboardingLayout>

      {showOtpModal && (
        <OtpVerifyModal 
          email={formData.emailAddress} 
          onClose={() => setShowOtpModal(false)} 
        />
      )}
    </>
  )
}

export default SignUpPage
