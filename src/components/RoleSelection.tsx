import { User, Building2, Briefcase, Landmark } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface RoleSelectionProps {
  onSelectRole: (role: 'sme' | 'bank') => void;
}

export function RoleSelection({ onSelectRole }: RoleSelectionProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary px-4 py-8 overflow-x-hidden">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="mb-3 md:mb-4 text-xl md:text-2xl">Welcome to WeManage</h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Are you applying for a loan or managing lending operations?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          <Card className="p-6 md:p-8 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onSelectRole('sme')}>
            <div className="text-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Briefcase className="h-8 w-8 md:h-10 md:w-10 text-primary" />
              </div>
              <h2 className="mb-2 md:mb-3 text-lg md:text-xl">SME</h2>
              <p className="text-muted-foreground mb-4 md:mb-6 text-sm md:text-base">
                Apply for business loans with AI-powered credit scoring and dynamic repayment plans
              </p>
              <Button className="w-full h-10 md:h-11 text-sm md:text-base" onClick={() => onSelectRole('sme')}>
                Apply for Loan
              </Button>
            </div>
          </Card>

          <Card className="p-6 md:p-8 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onSelectRole('bank')}>
            <div className="text-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Landmark className="h-8 w-8 md:h-10 md:w-10 text-accent" />
              </div>
              <h2 className="mb-2 md:mb-3 text-lg md:text-xl">Bank</h2>
              <p className="text-muted-foreground mb-4 md:mb-6 text-sm md:text-base">
                Review loan applications, monitor portfolio health, and manage SME lending operations
              </p>
              <Button className="w-full h-10 md:h-11 text-sm md:text-base" variant="secondary" onClick={() => onSelectRole('bank')}>
                Bank Portal
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}