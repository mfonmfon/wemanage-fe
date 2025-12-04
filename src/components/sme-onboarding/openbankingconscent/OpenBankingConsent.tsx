import { useState } from 'react';
import { Button } from '../../ui/button';
import { Card } from '../../ui/card';
import { Checkbox } from '../../ui/checkbox';
import { Label } from '../../ui/label';
import { Eye, Lock, TrendingUp, Clock, Shield } from 'lucide-react';

interface OpenBankingConsentProps {
  accounts: any[];
  onConnect: () => void;
}

export function OpenBankingConsent({ accounts, onConnect }: OpenBankingConsentProps) {
  const [consented, setConsented] = useState(false);

  const dataPoints = [
    {
      icon: Eye,
      title: 'Account Balances',
      description: 'View current balances across all your linked accounts',
    },
    {
      icon: TrendingUp,
      title: 'Transaction History',
      description: 'Analyze income, expenses, and cash flow patterns',
    },
    {
      icon: Clock,
      title: 'Real-time Updates',
      description: 'Continuous monitoring for accurate credit assessment',
    },
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'CBN-approved Open Banking standards',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary px-4 py-8 md:py-12 overflow-x-hidden">
      <Card className="w-full max-w-3xl p-6 md:p-8">
        <div className="mb-6 md:mb-8">
          <h1 className="mb-2 text-xl md:text-2xl">Open Banking Consent</h1>
          <p className="text-muted-foreground text-sm md:text-base">
            WeManage needs your permission to access financial data for loan evaluation and repayment scheduling
          </p>
        </div>

        {accounts && accounts.length > 0 && (
          <div className="mb-6 md:mb-8">
            <h3 className="mb-3 md:mb-4 text-base md:text-lg">Connected Accounts ({accounts.length})</h3>
            <div className="grid gap-2 md:gap-3">
              {accounts.map((account, index) => (
                <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 md:p-4 bg-muted rounded-lg gap-2">
                  <div>
                    <p className="font-medium text-sm md:text-base">{account.bank_name || 'Bank Account'}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">{account.account_number || 'Connected'}</p>
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground">{account.account_type || 'Savings'}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mb-6 md:mb-8">
          <h3 className="mb-3 md:mb-4 text-base md:text-lg">What We'll Access</h3>
          <div className="grid md:grid-cols-2 gap-3 md:gap-4">
            {dataPoints.map((item, index) => (
              <div key={index} className="flex gap-3 md:gap-4 p-3 md:p-4 bg-muted rounded-lg">
                <div className="flex-shrink-0">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h4 className="mb-1 text-sm md:text-base">{item.title}</h4>
                  <p className="text-xs md:text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6 md:mb-8 p-3 md:p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-start gap-3">
            <Checkbox
              id="consent"
              checked={consented}
              onCheckedChange={(checked) => setConsented(checked as boolean)}
              className="mt-0.5"
            />
            <div>
              <Label htmlFor="consent" className="cursor-pointer">
                <p className="mb-1 text-sm md:text-base">
                  I authorize WeManage to access my financial data for loan evaluation and repayment scheduling
                </p>
                <p className="text-xs md:text-sm text-muted-foreground">
                  You can revoke this consent at any time from your dashboard settings
                </p>
              </Label>
            </div>
          </div>
        </div>

        {!consented && (
          <p className="text-xs md:text-sm text-destructive mb-3 md:mb-4 text-center">
            Consent is required to continue
          </p>
        )}

        <Button onClick={onConnect} disabled={!consented} className="w-full h-10 md:h-11 text-sm md:text-base">
          Connect Accounts & Continue
        </Button>
      </Card>
    </div>
  );
}
