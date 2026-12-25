'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import { apiFetch, formatINR } from '@/lib/api';
import { Bank, BankProduct } from '@/lib/types';
import { useAuth } from '@/lib/auth-context';
import { DemoModeBanner } from '@/components/banking/DemoModeBanner';
import { AadhaarEkycPanel } from '@/components/kyc/AadhaarEkycPanel';
import { FaceVerificationPanel } from '@/components/kyc/FaceVerificationPanel';
import { VideoKycPanel } from '@/components/kyc/VideoKycPanel';

const STEPS = [
  'Register / Login',
  'Select Bank',
  'Select Savings Account',
  'Check Eligibility',
  'Personal Details',
  'Aadhaar e-KYC (Demo)',
  'OTP Verification (Demo)',
  'Face Verification (Demo)',
  'Bank Video KYC (Demo)',
  'Review Application',
  'Submit Application',
  'Application Tracking',
];

function ApplyWorkflowContent() {
  const router = useRouter();
  const params = useSearchParams();
  const { user, loading: authLoading } = useAuth();

  // Step 1 is Register/Login (already satisfied once logged in, so start at Step 2)
  const [step, setStep] = useState(2);
  const [banks, setBanks] = useState<Bank[]>([]);
  const [selectedBankId, setSelectedBankId] = useState(params.get('bankId') || '');
  const [selectedProductId, setSelectedProductId] = useState(params.get('productId') || '');

  // Step 4 Eligibility
  const [age, setAge] = useState('25');
  const [occupation, setOccupation] = useState('Salaried');
  const [isResidentIndian, setIsResidentIndian] = useState(true);
  const [hasDocs, setHasDocs] = useState(true);
  const [eligResult, setEligResult] = useState<{ eligible: boolean; reasons: string[] } | null>(null);

  // Step 5 Personal Details
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [incomeRange, setIncomeRange] = useState('₹2.5 Lakh – ₹5 Lakh');

  // Draft application ID created before KYC steps (Steps 6-9)
  const [draftApp, setDraftApp] = useState<{ id: string; referenceId: string } | null>(null);
  const [aadhaarDone, setAadhaarDone] = useState(false);
  const [faceDone, setFaceDone] = useState(false);
  const [videoDone, setVideoDone] = useState(false);

  // Step 10 Consent
  const [informedConsent, setInformedConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{ id: string; referenceId: string } | null>(null);

  useEffect(() => {
    apiFetch<Bank[]>('/banks')
      .then((data) => {
        setBanks(data);
        if (!selectedBankId && data.length > 0) {
          setSelectedBankId(data[0].id);
        }
      })
      .catch(() => {});
  }, []);

  const selectedBank = banks.find((b) => b.id === selectedBankId);
  const bankProducts: BankProduct[] = selectedBank?.products || [];
  const selectedProduct = bankProducts.find((p) => p.id === selectedProductId) || bankProducts[0];

  useEffect(() => {
    if (selectedBank && bankProducts.length > 0 && !bankProducts.some((p) => p.id === selectedProductId)) {
      setSelectedProductId(bankProducts[0].id);
    }
  }, [selectedBankId, banks]);

  const runEligibility = async () => {
    if (!selectedProduct) return;
    const res = await apiFetch<{ eligible: boolean; reasons: string[] }>(
      `/products/${selectedProduct.id}/eligibility-check`,
      {
        method: 'POST',
        body: JSON.stringify({
          age: Number(age) || 18,
          occupation,
          isResidentIndian,
          hasAadhaarAndPan: hasDocs,
        }),
      },
    );
    setEligResult(res);
  };

  const ensureDraftCreated = async () => {
    if (draftApp) return draftApp;
    if (!selectedBank || !selectedProduct) {
      throw new Error('Please select a bank and savings account first.');
    }
    const created = await apiFetch<{ id: string; referenceId: string }>('/applications', {
      method: 'POST',
      body: JSON.stringify({
        bankId: selectedBank.id,
        productId: selectedProduct.id,
        applicantData: { city, state: stateName, pincode, occupation, incomeRange },
        eligibilityResult: eligResult || {},
      }),
    });
    setDraftApp(created);
    return created;
  };

  const handleNext = async () => {
    setError(null);
    if (step === 5) {
      try {
        setSubmitting(true);
        await ensureDraftCreated();
        setStep(6);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setSubmitting(false);
      }
      return;
    }
    if (step === 6 || step === 7) {
      setStep(8);
      return;
    }
    if (step === 10 && !informedConsent) {
      setError('Please check the informed consent box to continue.');
      return;
    }
    setStep((s) => Math.min(11, s + 1));
  };

  const handleSubmitApplication = async () => {
    if (!user) {
      router.push('/login');
      return;
    }
    if (!informedConsent) {
      setError('Please provide informed consent in the Review step.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const draft = await ensureDraftCreated();
      await apiFetch(`/applications/${draft.id}/submit`, {
        method: 'POST',
        body: JSON.stringify({
          informedConsent: true,
          applicantData: { city, state: stateName, pincode, occupation, incomeRange },
        }),
      });
      setSubmittedRef(draft);
      setStep(12);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!authLoading && !user) {
    return (
      <div className="bg-surface py-14">
        <div className="mx-auto max-w-lg rounded-xl border border-gray-200 bg-white p-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Step 1 of 12 — Register / Login
          </span>
          <h1 className="mt-2 text-2xl font-bold text-navy-700">Login Required to Apply</h1>
          <p className="mt-2 text-sm text-gray-600">
            Please register or log in on UniBank so you can complete your Demo KYC and track your
            savings account application.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/login" className="btn-primary text-sm">Login</Link>
            <Link href="/register" className="btn-secondary text-sm">Get Started</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <DemoModeBanner className="mb-6" />

        {/* 12-Step Progress Indicator */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-navy-700">
            <span>Step {step} of 12: {STEPS[step - 1]}</span>
            <span>{Math.round((step / 12) * 100)}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full bg-navy-700 transition-all"
              style={{ width: `${(step / 12) * 100}%` }}
            />
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </div>
          )}

          {/* STEP 2: Select Bank */}
          {step === 2 && (
            <div>
              <h1 className="text-xl font-bold text-navy-700">Step 2: Select Participating Bank</h1>
              <p className="mt-1 text-sm text-gray-600">Choose a bank from the UniBank catalogue.</p>
              <select
                value={selectedBankId}
                onChange={(e) => setSelectedBankId(e.target.value)}
                className="mt-4 w-full rounded-lg border border-gray-300 px-3 py-3 text-sm"
              >
                {banks.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.category.replace('_', ' ')})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* STEP 3: Select Savings Account */}
          {step === 3 && (
            <div>
              <h1 className="text-xl font-bold text-navy-700">Step 3: Select Savings Account</h1>
              <p className="mt-1 text-sm text-gray-600">
                Available products at <strong>{selectedBank?.name}</strong>:
              </p>
              <div className="mt-4 space-y-3">
                {bankProducts.map((p) => (
                  <label
                    key={p.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 ${
                      selectedProduct?.id === p.id ? 'border-navy-700 bg-navy-50/40' : 'border-gray-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="product"
                      checked={selectedProduct?.id === p.id}
                      onChange={() => setSelectedProductId(p.id)}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-bold text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-600">{p.summary}</p>
                      <p className="mt-1 text-xs font-medium text-navy-700">
                        Opening: {formatINR(p.minOpeningBalance)} • Avg Balance: {formatINR(p.minAverageBalance)} ({p.averageBalancePeriod})
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: Check Eligibility */}
          {step === 4 && (
            <div>
              <h1 className="text-xl font-bold text-navy-700">Step 4: Check Eligibility</h1>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-gray-700">Your Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700">Occupation</label>
                  <select
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                  >
                    <option value="Student">Student</option>
                    <option value="Salaried">Salaried</option>
                    <option value="Self-Employed">Self-Employed</option>
                    <option value="Homemaker">Homemaker</option>
                    <option value="Senior Citizen">Senior Citizen</option>
                  </select>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-xs text-gray-700">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={isResidentIndian} onChange={(e) => setIsResidentIndian(e.target.checked)} />
                  I am a Resident Indian
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={hasDocs} onChange={(e) => setHasDocs(e.target.checked)} />
                  I have Aadhaar / PAN (or Form 60) for bank KYC
                </label>
              </div>
              <button type="button" onClick={runEligibility} className="btn-secondary mt-4 py-2 text-xs">
                Verify Indicative Eligibility
              </button>
              {eligResult && (
                <div className={`mt-4 rounded-lg p-3 text-xs ${eligResult.eligible ? 'bg-green-50 text-green-900' : 'bg-amber-50 text-amber-900'}`}>
                  {eligResult.eligible ? 'You appear eligible to proceed.' : eligResult.reasons.join(' ')}
                </div>
              )}
            </div>
          )}

          {/* STEP 5: Enter Personal Details */}
          {step === 5 && (
            <div>
              <h1 className="text-xl font-bold text-navy-700">Step 5: Enter Personal Details</h1>
              <p className="mt-1 text-xs text-gray-600">
                We collect only basic details needed to initiate onboarding. Never enter bank passwords or real Aadhaar OTPs.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-gray-700">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Pune"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700">State</label>
                  <input
                    type="text"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="Maharashtra"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700">PIN Code</label>
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="411001"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700">Annual Income Range</label>
                  <select
                    value={incomeRange}
                    onChange={(e) => setIncomeRange(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                  >
                    <option value="Up to ₹2.5 Lakh">Up to ₹2.5 Lakh</option>
                    <option value="₹2.5 Lakh – ₹5 Lakh">₹2.5 Lakh – ₹5 Lakh</option>
                    <option value="₹5 Lakh – ₹10 Lakh">₹5 Lakh – ₹10 Lakh</option>
                    <option value="Above ₹10 Lakh">Above ₹10 Lakh</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 6 & 7: Aadhaar e-KYC + OTP Verification (DEMO) */}
          {(step === 6 || step === 7) && draftApp && (
            <div>
              <h1 className="mb-3 text-xl font-bold text-navy-700">
                {step === 6 ? 'Step 6: Aadhaar e-KYC (Demo)' : 'Step 7: OTP Verification (Demo)'}
              </h1>
              <AadhaarEkycPanel
                applicationId={draftApp.id}
                onOtpSent={() => setStep(7)}
                onVerified={() => setAadhaarDone(true)}
              />
            </div>
          )}

          {/* STEP 8: Face Verification (DEMO) */}
          {step === 8 && draftApp && (
            <div>
              <h1 className="mb-3 text-xl font-bold text-navy-700">Step 8: Face Verification (Demo)</h1>
              <FaceVerificationPanel
                applicationId={draftApp.id}
                onVerified={() => setFaceDone(true)}
              />
            </div>
          )}

          {/* STEP 9: Bank Video KYC (DEMO) */}
          {step === 9 && draftApp && (
            <div>
              <h1 className="mb-3 text-xl font-bold text-navy-700">Step 9: Bank Video KYC (Demo)</h1>
              <VideoKycPanel
                applicationId={draftApp.id}
                bankName={selectedBank?.name || 'Participating Bank'}
                onCompleted={() => setVideoDone(true)}
              />
            </div>
          )}

          {/* STEP 10: Review Application */}
          {step === 10 && (
            <div>
              <h1 className="text-xl font-bold text-navy-700">Step 10: Review Application</h1>
              <div className="mt-4 space-y-2 rounded-lg bg-surface p-4 text-sm">
                <p><strong>Applicant:</strong> {user?.fullName} ({user?.mobileNumber})</p>
                <p><strong>Selected Bank:</strong> {selectedBank?.name}</p>
                <p><strong>Savings Account:</strong> {selectedProduct?.name}</p>
                <p><strong>Location:</strong> {city || '-'}, {stateName || '-'} {pincode}</p>
                <p><strong>Demo KYC Progress:</strong> Aadhaar: {aadhaarDone ? 'Completed (Demo)' : 'Pending'} • Face: {faceDone ? 'Completed (Demo)' : 'Pending'} • Video KYC: {videoDone ? 'Completed (Demo)' : 'Pending'}</p>
              </div>
              <label className="mt-5 flex items-start gap-2.5 rounded-lg border border-gray-200 p-4 text-xs text-gray-700">
                <input
                  type="checkbox"
                  checked={informedConsent}
                  onChange={(e) => setInformedConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4"
                />
                <span>
                  I understand that <strong>UniBank is not a bank</strong> and this is a{' '}
                  <strong>DEMO MODE</strong> application. I give informed consent to submit this
                  simulated application.
                </span>
              </label>
            </div>
          )}

          {/* STEP 11: Submit Application */}
          {step === 11 && (
            <div>
              <h1 className="text-xl font-bold text-navy-700">Step 11: Submit Application (Demo)</h1>
              <p className="mt-2 text-sm text-gray-600">
                Submit your application to <strong>{selectedBank?.name}</strong> (DEMO MODE). No
                real bank account will be opened.
              </p>
              <button
                type="button"
                onClick={handleSubmitApplication}
                disabled={submitting || !informedConsent}
                className="btn-primary mt-6 text-sm"
              >
                {submitting ? 'Submitting...' : 'Submit Demo Application'}
              </button>
            </div>
          )}

          {/* STEP 12: Application Tracking Dashboard */}
          {step === 12 && submittedRef && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle2 className="h-6 w-6" />
                <h1 className="text-xl font-bold">Step 12: Application Submitted (DEMO MODE)</h1>
              </div>
              <p className="text-sm text-gray-700">
                Your Reference ID is <strong>{submittedRef.referenceId}</strong>. You can now track
                your KYC and application status in your UniBank Customer Dashboard.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/dashboard/applications/${submittedRef.id}`}
                  className="btn-primary text-sm"
                >
                  Open Application Tracking Dashboard
                </Link>
                <Link href="/dashboard" className="btn-secondary text-sm">
                  Go to Dashboard
                </Link>
              </div>
            </div>
          )}

          {/* Step Navigation */}
          {step < 12 && (
            <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(2, s - 1))}
                disabled={step === 2}
                className="btn-secondary py-2 text-sm"
              >
                <ArrowLeft className="mr-1.5 h-4 w-4" /> Back
              </button>

              {step < 11 && (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={submitting}
                  className="btn-primary py-2 text-sm"
                >
                  {submitting ? 'Saving...' : 'Next Step'} <ArrowRight className="ml-1.5 h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading application wizard...</div>}>
      <ApplyWorkflowContent />
    </Suspense>
  );
}
