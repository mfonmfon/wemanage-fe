import { Button } from '../../ui/button';
import { Card } from '../../ui/card';
import { Building2, Zap } from 'lucide-react';

interface StartScreenProps {
  onSelectALAT: () => void;
  onSelectNormal: () => void;
}

export function StartScreen({ onSelectALAT, onSelectNormal }: StartScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary px-4 py-8 overflow-x-hidden">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="mb-3 md:mb-4 text-xl md:text-2xl">Get Started with WeManage</h1>
          <p className="text-muted-foreground text-sm md:text-base">Choose your preferred onboarding method</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          <Card className="p-6 md:p-8 hover:shadow-lg transition-shadow cursor-pointer" onClick={onSelectALAT}>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 md:mb-6">
                <Zap className="h-7 w-7 md:h-8 md:w-8 text-primary" />
              </div>
              <h3 className="mb-2 md:mb-3 text-base md:text-lg">Continue with ALAT</h3>
              <p className="text-muted-foreground text-xs md:text-sm mb-4 md:mb-6">
                Faster processing for existing Wema Bank customers with instant payroll and account verification
              </p>
              <Button className="w-full h-10 md:h-11 text-sm md:text-base" onClick={onSelectALAT}>
                Continue with ALAT
              </Button>
            </div>
          </Card>

          <Card className="p-6 md:p-8 hover:shadow-lg transition-shadow cursor-pointer" onClick={onSelectNormal}>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 md:mb-6">
                <Building2 className="h-7 w-7 md:h-8 md:w-8 text-primary" />
              </div>
              <h3 className="mb-2 md:mb-3 text-base md:text-lg">Register Normally</h3>
              <p className="text-muted-foreground text-xs md:text-sm mb-4 md:mb-6">
                Complete the standard onboarding process connecting all your business bank accounts
              </p>
              <Button variant="outline" className="w-full h-10 md:h-11 text-sm md:text-base" onClick={onSelectNormal}>
                Register Normally
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
