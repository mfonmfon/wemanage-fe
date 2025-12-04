import { useState } from 'react';
import { StartScreen } from './sme-onboarding/startscreen/StartScreen';
import { BusinessInfo } from './sme-onboarding/businessinfo/BusinessInfo';
import { BVNVerification } from './sme-onboarding/bvnverification/BVNVerification';
import { AccountLinking } from './sme-onboarding/account-linking/AccountLinking';
import { OpenBankingConsent } from './sme-onboarding/openbankingconscent/OpenBankingConsent';
import { CACUpload } from './sme-onboarding/cacupload/CACUpload';
import { KYCVerification } from './sme-onboarding/kycverification/KYCVerification';
import { Card } from './ui/card';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

type OnboardingStep = 'start' | 'businessInfo' | 'bvn' | 'accountLinking' | 'consent' | 'cac' | 'kyc' | 'complete';

interface SMEOnboardingProps {
  onComplete: (token: string, name: string) => void;
}

export function SMEOnboarding({ onComplete }: SMEOnboardingProps) {
  const [step, setStep] = useState<OnboardingStep>('start');
  const [isALAT, setIsALAT] = useState(false);
  const [businessData, setBusinessData] = useState<any>({});
  const [bvn, setBvn] = useState('');
  const [accounts, setAccounts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleStartALAT = () => {
    setIsALAT(true);
    setStep('businessInfo');
  };

  const handleStartNormal = () => {
    setIsALAT(false);
    setStep('businessInfo');
  };

  const handleBusinessInfo = (data: any) => {
    setBusinessData(data);
    setStep('bvn');
  };

  const handleBVNSuccess = (bvnValue: string, linkedAccounts: any[]) => {
    setBvn(bvnValue);
    setAccounts(linkedAccounts);
    setStep('accountLinking');
  };

  const handleAccountLinkingNext = (selectedAccounts: any[]) => {
    setAccounts(selectedAccounts);
    setStep('consent');
  };

  const handleConsentConnect = () => {
    // Check if business is registered
    if (businessData.businessType === 'registered-business') {
      setStep('cac');
    } else {
      setStep('kyc');
    }
  };

  const handleCACNext = (cacNumber: string, cacFile: File | null) => {
    setBusinessData({ ...businessData, cacNumber, cacFile });
    setStep('kyc');
  };

  const handleCACSkip = () => {
    setStep('kyc');
  };

  const handleKYCComplete = async () => {
    setLoading(true);
    setStep('complete');

    try {
      // Simulate account creation and AI scoring
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Generate a mock session token
      const mockToken = `mock-token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      toast.success('Account created successfully!');
      
      // Complete onboarding with simulated data
      onComplete(mockToken, businessData.businessName);
    } catch (error: any) {
      console.error('Onboarding error:', error);
      toast.error('Failed to complete onboarding');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'complete') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary px-4 py-8 overflow-x-hidden">
        <Card className="w-full max-w-md p-6 md:p-8 text-center">
          <Loader2 className="h-12 w-12 md:h-16 md:w-16 animate-spin text-primary mx-auto mb-4 md:mb-6" />
          <h2 className="mb-2 text-lg md:text-xl">Processing Your Application</h2>
          <p className="text-muted-foreground mb-4 md:mb-6 text-sm md:text-base">
            Our AI is evaluating your creditworthiness and calculating your loan eligibility...
          </p>
          <div className="space-y-2 text-xs md:text-sm text-muted-foreground">
            <p>✓ Analyzing transaction history</p>
            <p>✓ Calculating credit score</p>
            <p>✓ Determining loan amount</p>
            <p>✓ Generating repayment schedule</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <>
      {step === 'start' && (
        <StartScreen
          onSelectALAT={handleStartALAT}
          onSelectNormal={handleStartNormal}
        />
      )}
      {step === 'businessInfo' && (
        <BusinessInfo onNext={handleBusinessInfo} />
      )}
      {step === 'bvn' && (
        <BVNVerification onSuccess={handleBVNSuccess} />
      )}
      {step === 'accountLinking' && (
        <AccountLinking 
          accounts={accounts}
          onNext={handleAccountLinkingNext}
        />
      )}
      {step === 'consent' && (
        <OpenBankingConsent
          accounts={accounts}
          onConnect={handleConsentConnect}
        />
      )}
      {step === 'cac' && (
        <CACUpload
          businessName={businessData.businessName}
          onNext={handleCACNext}
          onSkip={handleCACSkip}
        />
      )}
      {step === 'kyc' && (
        <KYCVerification onComplete={handleKYCComplete} />
      )}
    </>
  );
}
