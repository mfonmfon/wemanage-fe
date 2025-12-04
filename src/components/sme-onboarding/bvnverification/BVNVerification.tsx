import { useState } from 'react';
import { Button } from '../../ui/button';
import { Card } from '../../ui/card';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Loader2, Shield, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface BVNVerificationProps {
  onSuccess: (bvn: string, accounts: any[]) => void;
}

export function BVNVerification({ onSuccess }: BVNVerificationProps) {
  const [bvn, setBvn] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async () => {
    if (bvn.length !== 11) {
      setError('BVN must be 11 digits');
      return;
    }

    setLoading(true);
    setError('');

    try {
     
      await new Promise(resolve => setTimeout(resolve, 1500));

     
      const mockAccounts = [
        { 
          id: '1', 
          bankName: 'Wema Bank (ALAT)', 
          accountNumber: '0123456789',
          balance: 1850000,
          type: 'Savings'
        },
        { 
          id: '2', 
          bankName: 'First Bank', 
          accountNumber: '3001234567',
          balance: 980000,
          type: 'Current'
        },
        { 
          id: '3', 
          bankName: 'GTBank', 
          accountNumber: '0234567890',
          balance: 2170000,
          type: 'Current'
        }
      ];

      toast.success('BVN verified successfully!');
      onSuccess(bvn, mockAccounts);
    } catch (error: any) {
      console.error('BVN verification error:', error);
      setError(error.message || 'BVN could not be verified');
      toast.error('BVN verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary px-4 py-8 overflow-x-hidden">
      <Card className="w-full max-w-md p-6 md:p-8">
        <div className="flex flex-col items-center text-center mb-6 md:mb-8">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3 md:mb-4">
            <Shield className="h-7 w-7 md:h-8 md:w-8 text-primary" />
          </div>
          <h1 className="mb-2 text-xl md:text-2xl">BVN Verification</h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Enter your BVN to securely connect your bank accounts via Open Banking
          </p>
        </div>

        <div className="space-y-4 md:space-y-6">
          <div className="space-y-2">
            <Label htmlFor="bvn" className="text-sm md:text-base">Bank Verification Number (BVN)</Label>
            <Input
              id="bvn"
              type="text"
              maxLength={11}
              value={bvn}
              onChange={(e) => {
                setBvn(e.target.value.replace(/\D/g, ''));
                setError('');
              }}
              placeholder="12345678901"
              className="text-center text-base md:text-lg tracking-widest"
            />
            {error && (
              <div className="flex items-center gap-2 text-xs md:text-sm text-destructive">
                <AlertCircle className="h-3 w-3 md:h-4 md:w-4" />
                {error}
              </div>
            )}
          </div>

          <div className="bg-muted p-3 md:p-4 rounded-lg">
            <p className="text-xs md:text-sm text-muted-foreground">
              Your BVN is used to securely fetch your linked bank accounts. We comply with all CBN regulations and
              Open Banking standards.
            </p>
          </div>

          <Button
            onClick={handleVerify}
            disabled={loading || bvn.length !== 11}
            className="w-full h-10 md:h-11 text-sm md:text-base"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-3 w-3 md:h-4 md:w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              'Verify & Connect Accounts'
            )}
          </Button>
        </div>
      </Card>
    </div>
  );
}