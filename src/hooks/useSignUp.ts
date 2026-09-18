"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { AuthAPI } from "@/lib/api/auth.api";
import { NGStateAPI } from "@/lib/api/ngstate.api";
import { SignupRole } from "@/lib/validators/signup.schema";

export type { SignupRole };

export interface SignupFormData {
  // Step 1 - Account Type
  role: SignupRole | "";

  // Step 2 - Identity
  displayName: string;
  stageName: string;
  businessName: string;

  // Step 3 - Role-specific Info
  primaryPlatform: string;
  niche: string;
  contentCategory: string;
  audienceSizeRange: string;
  averageEngagementRate: string;
  contentFormats: string[];
  genres: string[];
  primaryProfession: string;
  specialization: string;
  yearsOfExperience: string;
  numberOfProductions: string;
  managementType: "SELF" | "TALENT_MANAGER" | "AGENCY";
  managerName: string;
  broadcastBand: string;
  primaryLanguage: string;
  contentFocus: string[];
  operatingRegions: string[];
  broadcastType: string;
  channelType: string;
  mediaTypes: string[];
  industry: string;
  signagePermitNumber: string;
  telephoneNumber: string;
  serviceTypes: string[];
  creativeType: string;
  toolsUsed: string[];
  skills: string[];
  contentStyle: string[];
  niches: string[];
  numberOfProjects: string;

  // Step 4 - Reach & Stats
  portfolioLink: string;
  availabilityType: string;
  audienceSize: string;

  // Step 5 - Personal Details & Account Security
  name: string;
  emailAddress: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  country: string;
  state: string;
  city: string;
  address: string;
  businessAddress: string;
  businessWebsite: string;
  rcNumber: string;
  tinNumber: string;
  contactPhone: string;
  idType: string;
  idNumber: string;
  accountType: "INDIVIDUAL" | "BUSINESS";
}

const initialFormData: SignupFormData = {
  role: "",
  displayName: "",
  stageName: "",
  businessName: "",
  primaryPlatform: "",
  niche: "",
  contentCategory: "",
  audienceSizeRange: "",
  averageEngagementRate: "",
  contentFormats: [],
  genres: [],
  primaryProfession: "",
  specialization: "",
  yearsOfExperience: "",
  numberOfProductions: "",
  managementType: "SELF",
  managerName: "",
  broadcastBand: "",
  primaryLanguage: "",
  contentFocus: [],
  operatingRegions: [],
  broadcastType: "",
  channelType: "",
  mediaTypes: [],
  industry: "",
  signagePermitNumber: "",
  telephoneNumber: "",
  serviceTypes: [],
  creativeType: "",
  toolsUsed: [],
  skills: [],
  contentStyle: [],
  niches: [],
  numberOfProjects: "",
  portfolioLink: "",
  availabilityType: "",
  audienceSize: "",
  name: "",
  emailAddress: "",
  phoneNumber: "",
  password: "",
  confirmPassword: "",
  country: "Nigeria",
  state: "",
  city: "",
  address: "",
  businessAddress: "",
  businessWebsite: "",
  rcNumber: "",
  tinNumber: "",
  contactPhone: "",
  idType: "",
  idNumber: "",
  accountType: "BUSINESS",
};

/** Build the exact API payload depending on role */
function buildPayload(f: SignupFormData): Record<string, any> {
  const base = {
    name: (f.managementType === 'TALENT_MANAGER' || f.managementType === 'AGENCY') ? f.managerName : f.name,
    emailAddress: f.emailAddress,
    phoneNumber: f.phoneNumber,
    password: f.password,
    authProvider: "INTERNAL",
    country: f.country,
    state: f.state,
    city: f.city,
    address: f.address,
  };

  switch (f.role) {
    case "INFLUENCER":
      return {
        ...base,
        role: "INFLUENCER",
        influencerInfo: {
          displayName: f.displayName,
          primaryPlatform: f.primaryPlatform,
          contentCategory: f.contentCategory,
          niche: f.niche,
          audienceSizeRange: f.audienceSizeRange,
          averageEngagementRate: f.averageEngagementRate ? Number(f.averageEngagementRate) : undefined,
          contentFormats: f.contentFormats,
          portfolioLink: f.portfolioLink || undefined,
          availabilityType: f.availabilityType || undefined,
          primaryLanguage: f.primaryLanguage || undefined,
        },
      };
    case "ARTIST":
      return {
        ...base,
        role: "ARTIST",
        artistInfo: {
          stageName: f.stageName || f.displayName,
          primaryProfession: f.primaryProfession,
          specialization: f.specialization || undefined,
          genres: f.genres,
          yearsOfExperience: f.yearsOfExperience ? Number(f.yearsOfExperience) : undefined,
          numberOfProductions: f.numberOfProductions ? Number(f.numberOfProductions) : undefined,
          availabilityType: f.availabilityType || undefined,
          portfolioLink: f.portfolioLink || undefined,
          managementType: f.managementType,
          primaryLanguage: f.primaryLanguage || undefined,
        },
      };
    case "RADIO_STATION":
      return {
        ...base,
        role: "RADIO_STATION",
        radioStationInfo: {
          businessName: f.businessName,
          businessAddress: f.businessAddress || undefined,
          rcNumber: f.rcNumber || undefined,
          tinNumber: f.tinNumber || undefined,
          contactPhone: f.contactPhone || undefined,
          businessWebsite: f.businessWebsite || undefined,
          operatingRegions: f.operatingRegions,
          yearsOfOperation: f.yearsOfExperience ? Number(f.yearsOfExperience) : undefined,
          broadcastBand: f.broadcastBand || undefined,
          primaryLanguage: f.primaryLanguage || undefined,
          contentFocus: f.contentFocus,
          averageDailyListenership: f.audienceSize ? Number(f.audienceSize) : undefined,
        },
      };
    case "TV_STATION":
      return {
        ...base,
        role: "TV_STATION",
        tvStationInfo: {
          businessName: f.businessName,
          businessAddress: f.businessAddress || undefined,
          rcNumber: f.rcNumber || undefined,
          tinNumber: f.tinNumber || undefined,
          contactPhone: f.contactPhone || undefined,
          businessWebsite: f.businessWebsite || undefined,
          operatingRegions: f.operatingRegions,
          broadcastType: f.broadcastType || undefined,
          channelType: f.channelType || undefined,
          contentFocus: f.contentFocus,
          averageDailyViewership: f.audienceSize ? Number(f.audienceSize) : undefined,
          yearsOfOperation: f.yearsOfExperience ? Number(f.yearsOfExperience) : undefined,
        },
      };
    case "MEDIA_HOUSE":
      return {
        ...base,
        role: "MEDIA_HOUSE",
        mediaHouseInfo: {
          businessName: f.businessName,
          businessAddress: f.businessAddress || undefined,
          rcNumber: f.rcNumber || undefined,
          tinNumber: f.tinNumber || undefined,
          contactPhone: f.contactPhone || undefined,
          businessWebsite: f.businessWebsite || undefined,
          operatingRegions: f.operatingRegions,
          mediaTypes: f.mediaTypes,
          contentFocus: f.contentFocus,
          estimatedMonthlyReach: f.audienceSize ? Number(f.audienceSize) : undefined,
          yearsOfOperation: f.yearsOfExperience ? Number(f.yearsOfExperience) : undefined,
        },
      };
    case "HOST":
      return {
        ...base,
        role: "HOST",
        idType: f.idType || undefined,
        idNumber: f.idNumber || undefined,
        tinNumber: f.tinNumber || undefined,
        hostInfo: {
          businessName: f.businessName,
          businessAddress: f.businessAddress || undefined,
          businessWebsite: f.businessWebsite || undefined,
          telephoneNumber: f.telephoneNumber || undefined,
          industry: f.industry || undefined,
          signagePermitNumber: f.signagePermitNumber || undefined,
        },
      };
    case "PRODUCER":
      return {
        ...base,
        role: "PRODUCER",
        accountType: f.accountType,
        producerInfo: {
          businessName: f.businessName || undefined,
          businessAddress: f.businessAddress || undefined,
          businessWebsite: f.businessWebsite || undefined,
          idType: f.idType || undefined,
          idNumber: f.idNumber || undefined,
          tinNumber: f.tinNumber || undefined,
          serviceTypes: f.serviceTypes,
          yearsOfExperience: f.yearsOfExperience ? Number(f.yearsOfExperience) : undefined,
          numberOfProductions: f.numberOfProductions ? Number(f.numberOfProductions) : undefined,
          portfolioLink: f.portfolioLink || undefined,
          specialization: f.specialization || undefined,
        },
      };
    case "TALENT_MANAGER":
      return {
        ...base,
        role: "TALENT_MANAGER",
        accountType: f.accountType,
        talentManagerInfo: {
          businessName: f.businessName || undefined,
          businessAddress: f.businessAddress || undefined,
          businessWebsite: f.businessWebsite || undefined,
          idType: f.idType || undefined,
          idNumber: f.idNumber || undefined,
          tinNumber: f.tinNumber || undefined,
          serviceTypes: f.serviceTypes,
          yearsOfExperience: f.yearsOfExperience ? Number(f.yearsOfExperience) : undefined,
          portfolioLink: f.portfolioLink || undefined,
        },
      };
    case "UGC_CREATOR":
      return {
        ...base,
        role: "UGC_CREATOR",
        ugcCreatorInfo: {
          displayName: f.displayName,
          contentStyle: f.contentStyle,
          niches: f.niches,
          contentFormats: f.contentFormats,
          yearsOfExperience: f.yearsOfExperience ? Number(f.yearsOfExperience) : undefined,
          portfolioLink: f.portfolioLink || undefined,
          availabilityType: f.availabilityType || undefined,
        },
      };
    case "CREATOR":
      return {
        ...base,
        role: "CREATOR",
        creativeInfo: {
          displayName: f.displayName,
          creativeType: f.creativeType,
          specialization: f.specialization || undefined,
          toolsUsed: f.toolsUsed,
          yearsOfExperience: f.yearsOfExperience ? Number(f.yearsOfExperience) : undefined,
          numberOfProjects: f.numberOfProjects ? Number(f.numberOfProjects) : undefined,
          portfolioLink: f.portfolioLink || undefined,
          availabilityType: f.availabilityType || undefined,
          contactPhone: f.contactPhone || undefined,
          skills: f.skills,
        },
      };
    default:
      return { ...base, role: f.role };
  }
}

export default function useSignUp() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [formData, setFormData] = useState<SignupFormData>(initialFormData);

  const updateFormData = (data: Partial<SignupFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const totalSteps = 3;

  const nextStep = () => {
    if (step === totalSteps) {
      handleSubmit();
      return;
    }
    setStep((s) => Math.min(s + 1, totalSteps));
  };
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const isStep1Valid = !!formData.role;
  const isStep2Valid = !!(
    (formData.role === "INFLUENCER" || formData.role === "UGC_CREATOR" || formData.role === "CREATOR"
      ? !!formData.displayName
      : formData.role === "ARTIST"
      ? !!(formData.stageName || formData.displayName)
      : !!(formData.businessName || formData.displayName)) &&
    (formData.role === "INFLUENCER"
      ? !!(formData.primaryPlatform && formData.niche)
      : formData.role === "ARTIST"
      ? !!formData.primaryProfession
      : formData.role === "CREATOR"
      ? !!formData.creativeType
      : true)
  );
  
  const isStep3Valid = !!(
    ((formData.managementType === 'TALENT_MANAGER' || formData.managementType === 'AGENCY') ? formData.managerName : formData.name) &&
    formData.emailAddress &&
    formData.phoneNumber &&
    formData.password &&
    formData.password === formData.confirmPassword &&
    formData.state &&
    formData.city &&
    formData.address
  );

  const isNextDisabled = (
    (step === 1 && !isStep1Valid) ||
    (step === 2 && !isStep2Valid) ||
    (step === 3 && !isStep3Valid)
  );

  const handleSubmit = async () => {
    if (!isStep3Valid) {
      toast.error("Please fill all required fields");
      return;
    }
    try {
      setLoading(true);
      const payload = buildPayload(formData);
      await AuthAPI.signup(payload);
      toast.success("Account created! Please verify your email.");
      // Store email for OTP verification
      sessionStorage.setItem("signup_email", formData.emailAddress);
      setShowOtpModal(true);
    } catch (err: any) {
      toast.error(err.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    step, nextStep, prevStep,
    formData, updateFormData,
    loading, handleSubmit,
    isNextDisabled,
    showOtpModal, setShowOtpModal,
    totalSteps
  };
}
