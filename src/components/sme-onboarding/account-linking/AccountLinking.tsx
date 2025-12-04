import { useState } from "react";
import { CheckCircle2, Building2 } from "lucide-react";
import { Button } from "../../ui/button";
import { Card } from "../../ui/card";

// Import bank logos
import gtbankLogo from "../../../assets/gtbank.png";
import accessLogo from "../../../assets/access-logo.png";
import firstbankLogo from "../../../assets/firstbank.png";
import kudaLogo from "../../../assets/kuda.jpeg";
import wemaLogo from "../../../assets/wema-logo.jpeg";
import zenithLogo from "../../../assets/zenith.png";
import monipointLogo from "../../../assets/monipoint-logo.png";
import piggyvestLogo from "../../../assets/piggyvest.png";
import genericLogo from "../../../assets/generic-bank-logo.png";

interface BankAccount {
  id: string;
  bankName?: string;
  name?: string;
  type?: string;
  accountNumber: string;
  balance?: number;
}

interface AccountLinkingProps {
  accounts: BankAccount[];
  onNext: (selectedAccounts: BankAccount[]) => void;
}

// Map bank names to logos
const getBankLogo = (bankName: string): string => {
  const name = bankName.toLowerCase();
  
  if (name.includes('gtbank') || name.includes('gt bank') || name.includes('guaranty')) return gtbankLogo;
  if (name.includes('access')) return accessLogo;
  if (name.includes('first bank') || name.includes('firstbank')) return firstbankLogo;
  if (name.includes('kuda')) return kudaLogo;
  if (name.includes('wema') || name.includes('alat')) return wemaLogo;
  if (name.includes('zenith')) return zenithLogo;
  if (name.includes('monipoint')) return monipointLogo;
  if (name.includes('piggyvest')) return piggyvestLogo;
  
  return genericLogo;
};

export function AccountLinking({ accounts, onNext }: AccountLinkingProps) {
  const [selectedAccountIds, setSelectedAccountIds] = useState<string[]>([]);

  const toggleAccount = (id: string) => {
    setSelectedAccountIds((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    const selected = accounts.filter(acc => selectedAccountIds.includes(acc.id));
    onNext(selected);
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4 py-8 md:py-12 lg:py-16 overflow-x-hidden">
      <Card className="w-full max-w-4xl p-6 md:p-8 lg:p-10">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8 lg:mb-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl mb-2 md:mb-3">
            Connect Your Accounts
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto">
            Select the accounts you'd like to link to{" "}
            <span className="font-semibold text-primary">WeManage</span>
          </p>
        </div>

        {/* Account Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
          {accounts.map((account) => {
            const isSelected = selectedAccountIds.includes(account.id);
            const accountName = account.bankName || account.name || 'Bank Account';
            const accountBalance = account.balance || 0;

            return (
              <Card
                key={account.id}
                onClick={() => toggleAccount(account.id)}
                className={`relative p-4 md:p-5 cursor-pointer transition-all duration-200 hover:shadow-md
                ${
                  isSelected
                    ? "bg-primary/5 border-2 border-primary"
                    : "bg-card hover:bg-accent/5 border"
                }`}
              >
                {/* Check icon */}
                {isSelected && (
                  <div className="absolute top-3 right-3 text-primary">
                    <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                )}

                {/* Card content */}
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-lg flex items-center justify-center border border-border p-2 flex-shrink-0">
                    <img 
                      src={getBankLogo(accountName)} 
                      alt={accountName}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm md:text-base lg:text-lg font-semibold text-foreground truncate">
                      {accountName}
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground font-mono">
                      {account.accountNumber}
                    </p>
                    {account.type && (
                      <p className="text-xs text-muted-foreground capitalize">
                        {account.type}
                      </p>
                    )}
                  </div>

                  {accountBalance > 0 && (
                    <div className="text-right flex-shrink-0">
                      <p className="font-semibold text-foreground text-xs md:text-sm lg:text-base">
                        {formatCurrency(accountBalance)}
                      </p>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Footer - Fixed positioning */}
        <div className="flex items-center justify-between gap-4 pt-4 md:pt-6 border-t border-border">
          <p className="text-xs md:text-sm text-muted-foreground">
            {selectedAccountIds.length} of {accounts.length} selected
          </p>
          <Button
            onClick={handleContinue}
            disabled={selectedAccountIds.length === 0}
            className="h-10 md:h-11 px-6 md:px-8 text-sm md:text-base"
          >
            Continue
          </Button>
        </div>
      </Card>
    </div>
  );
}
