import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, AlertTriangle, CheckCircle, FileText, Calendar, Clock, Building2, ArrowRight, RefreshCw, Shield } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Progress } from '../ui/progress';
import { toast } from 'sonner';

interface SMEDashboardProps {
  onNavigate: (view: string) => void;
  accessToken: string;
}

interface CreditData {
  creditScore: number;
  revenueGrade: string;
  defaultRisk: number;
  eligibleLoan: number;
  monthlyRevenue: number;
  expenses: number;
}

export function SMEDashboard({ onNavigate, accessToken }: SMEDashboardProps) {
  const [creditData, setCreditData] = useState<CreditData>({
    creditScore: 82,
    revenueGrade: 'A',
    defaultRisk: 3.2,
    eligibleLoan: 5000000,
    monthlyRevenue: 2500000,
    expenses: 1200000,
  });
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState<string>('');
  const [showLoanModal, setShowLoanModal] = useState(false);
  const [loanAmount, setLoanAmount] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    fetchCreditData();
    fetchUserProfile();
  }, []);

  const fetchCreditData = async () => {
    setLoading(true);
    try {
      // Simulate AI credit scoring
      await new Promise(resolve => setTimeout(resolve, 1000));
      // In production, this would fetch real scoring data
      setCreditData({
        creditScore: 82,
        revenueGrade: 'A',
        defaultRisk: 3.2,
        eligibleLoan: 5000000,
        monthlyRevenue: 2500000,
        expenses: 1200000,
      });
    } catch (error) {
      console.log('Error fetching credit data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserProfile = async () => {
    try {
      // Simulate fetching user profile
      await new Promise(resolve => setTimeout(resolve, 500));
      setUserName('TechVentures Ltd');
    } catch (error) {
      console.log('Error fetching user profile:', error);
    }
  };

  const handleApplyLoan = async () => {
    setApplying(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      // In production, this would submit loan application
      alert(`Loan application submitted for ₦${parseFloat(loanAmount).toLocaleString('en-NG')}`);
      setShowLoanModal(false);
      setLoanAmount('');
    } catch (error) {
      console.log('Error applying for loan:', error);
    } finally {
      setApplying(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return <Badge className="bg-green-50 text-green-700 hover:bg-green-50">Excellent</Badge>;
    if (score >= 60) return <Badge className="bg-yellow-50 text-yellow-700 hover:bg-yellow-50">Good</Badge>;
    return <Badge className="bg-red-50 text-red-700 hover:bg-red-50">Fair</Badge>;
  };

  const firstName = userName.split(' ')[0] || 'Business Owner';

  const handleNavigation = (view: string) => {
    const messages: Record<string, string> = {
      'transactions': '📊 Opening Transaction History...',
      'receive': '🏦 Opening Connected Accounts...',
      'audit': '🔐 Opening Audit Trail...',
      'alerts': '🔔 Opening All Alerts...',
      'repayment': '💰 Opening Repayment Options...',
      'addAccount': '➕ Opening Add Account...',
    };
    
    toast.info(messages[view] || 'Navigating...');
    // In production, this would navigate to actual pages
    // For now, showing toast notification as feedback
  };

  return (
    <div className="container mx-auto px-4 py-4 md:py-8 max-w-7xl overflow-x-hidden">
      {/* Welcome Message */}
      <div className="mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl">Welcome, {firstName}</h2>
        <p className="text-muted-foreground text-xs md:text-sm">Your AI-powered credit assessment</p>
      </div>

      {/* Credit Score Card */}
      <Card className="p-4 md:p-6 mb-4 md:mb-6 bg-gradient-to-br from-[#4A005E] to-[#370046] dark:from-[#E847AE] dark:to-[#C73590] text-white">
        <div className="flex items-center justify-between mb-3 md:mb-4">
          <div>
            <p className="text-white/80 text-xs md:text-sm mb-2">Credit Score</p>
            <div className="flex items-center gap-2 md:gap-3">
              <h1 className="text-2xl md:text-4xl font-mono">
                {creditData.creditScore}/100
              </h1>
              {getScoreBadge(creditData.creditScore)}
            </div>
            <p className="text-white/60 text-[10px] md:text-xs mt-1">Last updated 2 hours ago</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <TrendingUp className="h-6 w-6 md:h-10 md:w-10 text-white/60" />
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white/80 hover:text-white hover:bg-white/10 h-7 md:h-8 text-xs"
              onClick={fetchCreditData}
            >
              <RefreshCw className="h-3 w-3 md:mr-1" />
              <span className="hidden md:inline">Refresh</span>
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-2 md:gap-3 pt-3 md:pt-4 border-t border-white/20">
          <div>
            <p className="text-white/70 text-[10px] md:text-xs mb-1">Revenue Grade</p>
            <p className="font-mono text-lg md:text-xl">{creditData.revenueGrade}</p>
            <p className="text-white/60 text-[10px] md:text-xs">Very Stable</p>
          </div>
          <div>
            <p className="text-white/70 text-[10px] md:text-xs mb-1">Default Risk</p>
            <p className="font-mono text-lg md:text-xl">{creditData.defaultRisk}%</p>
            <p className="text-white/60 text-[10px] md:text-xs">Low Risk</p>
          </div>
          <div>
            <p className="text-white/70 text-[10px] md:text-xs mb-1">Eligible Loan</p>
            <p className="font-mono text-xs md:text-sm">₦{(creditData.eligibleLoan / 1000000).toFixed(1)}M</p>
            <Button 
              size="sm" 
              className="mt-1 bg-white text-[#4A005E] hover:bg-white/90 h-6 md:h-7 text-[10px] md:text-xs px-2"
              onClick={() => setShowLoanModal(true)}
            >
              Apply Now
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
        {/* Quick Actions */}
        <Card className="p-4 md:p-5">
          <h3 className="mb-3 text-sm md:text-base">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              className="w-full justify-start h-auto py-2 md:py-3" 
              variant="ghost" 
              onClick={() => setShowLoanModal(true)}
            >
              <div className="flex flex-col items-start gap-1 w-full">
                <DollarSign className="h-3 w-3 md:h-4 md:w-4" />
                <span className="text-xs md:text-sm">Apply for Loan</span>
              </div>
            </Button>
            <Button 
              className="w-full justify-start h-auto py-2 md:py-3" 
              variant="ghost" 
              onClick={() => handleNavigation('transactions')}
            >
              <div className="flex flex-col items-start gap-1 w-full">
                <FileText className="h-3 w-3 md:h-4 md:w-4" />
                <span className="text-xs md:text-sm">Transactions</span>
              </div>
            </Button>
            <Button 
              className="w-full justify-start h-auto py-2 md:py-3" 
              variant="ghost"
              onClick={() => handleNavigation('receive')}
            >
              <div className="flex flex-col items-start gap-1 w-full">
                <Building2 className="h-3 w-3 md:h-4 md:w-4" />
                <span className="text-xs md:text-sm">Accounts</span>
              </div>
            </Button>
            <Button 
              className="w-full justify-start h-auto py-2 md:py-3" 
              variant="ghost"
              onClick={() => handleNavigation('audit')}
            >
              <div className="flex flex-col items-start gap-1 w-full">
                <Shield className="h-3 w-3 md:h-4 md:w-4" />
                <span className="text-xs md:text-sm">Audit Trail</span>
              </div>
            </Button>
          </div>
        </Card>

        {/* AI Insights & Alerts */}
        <Card className="p-4 md:p-5 bg-accent/5 border-accent">
          <h3 className="mb-3 text-sm md:text-base">AI Insights & Alerts</h3>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-600 mt-0.5 shrink-0" />
              <p className="text-xs md:text-sm">
                Revenue increased 12% this month - credit score improved
              </p>
            </div>
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-3 w-3 md:h-4 md:w-4 text-yellow-600 mt-0.5 shrink-0" />
              <p className="text-xs md:text-sm">
                Cash flow volatility detected - consider adding accounts
              </p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-600 mt-0.5 shrink-0" />
              <p className="text-xs md:text-sm">
                Payroll consistency excellent - eligibility increased
              </p>
            </div>
          </div>
          <Button 
            className="w-full mt-3 text-xs md:text-sm" 
            size="sm" 
            variant="outline"
            onClick={() => handleNavigation('alerts')}
          >
            View All Alerts
          </Button>
        </Card>
      </div>

      {/* Revenue & Expense Overview */}
      <Card className="p-4 md:p-5 mb-4 md:mb-6">
        <h3 className="mb-3 md:mb-4 text-sm md:text-base">Financial Overview (Last 30 Days)</h3>
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs md:text-sm text-muted-foreground">Monthly Revenue</p>
              <TrendingUp className="h-3 w-3 md:h-4 md:w-4 text-green-600" />
            </div>
            <p className="text-lg md:text-2xl font-mono mb-1">₦{creditData.monthlyRevenue.toLocaleString('en-NG')}</p>
            <Badge className="bg-green-50 text-green-700 hover:bg-green-50 text-[10px] md:text-xs">+12% from last month</Badge>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs md:text-sm text-muted-foreground">Monthly Expenses</p>
              <FileText className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
            </div>
            <p className="text-lg md:text-2xl font-mono mb-1">₦{creditData.expenses.toLocaleString('en-NG')}</p>
            <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 text-[10px] md:text-xs">Within budget</Badge>
          </div>
        </div>
        <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs md:text-sm text-muted-foreground">Net Cash Flow</p>
            <p className="text-xs md:text-sm font-mono text-green-600">+₦{(creditData.monthlyRevenue - creditData.expenses).toLocaleString('en-NG')}</p>
          </div>
          <Progress value={((creditData.monthlyRevenue - creditData.expenses) / creditData.monthlyRevenue) * 100} className="h-2" />
        </div>
      </Card>

      {/* Repayment Simulation */}
      <Card className="p-4 md:p-5 mb-4 md:mb-6">
        <div className="flex items-center justify-between mb-3 md:mb-4">
          <h3 className="text-sm md:text-base">Repayment Simulation</h3>
          <Badge variant="outline" className="text-xs">Dynamic</Badge>
        </div>
        <div className="space-y-2 md:space-y-3">
          <div className="flex items-center justify-between p-2 md:p-3 bg-secondary rounded-lg">
            <div className="flex items-center gap-2">
              <Calendar className="h-3 w-3 md:h-4 md:w-4 text-primary shrink-0" />
              <span className="text-xs md:text-sm">Suggested repayment schedule</span>
            </div>
            <span className="text-xs md:text-sm font-mono">Weekly</span>
          </div>
          <div className="flex items-center justify-between p-2 md:p-3 bg-secondary rounded-lg">
            <div className="flex items-center gap-2">
              <Clock className="h-3 w-3 md:h-4 md:w-4 text-primary shrink-0" />
              <span className="text-xs md:text-sm">Estimated repayment period</span>
            </div>
            <span className="text-xs md:text-sm font-mono">12 months</span>
          </div>
          <div className="flex items-center justify-between p-2 md:p-3 bg-secondary rounded-lg">
            <div className="flex items-center gap-2">
              <DollarSign className="h-3 w-3 md:h-4 md:w-4 text-primary shrink-0" />
              <span className="text-xs md:text-sm">Recommended weekly amount</span>
            </div>
            <span className="text-xs md:text-sm font-mono">₦115,000</span>
          </div>
        </div>
        <Button 
          className="w-full mt-3 text-xs md:text-sm" 
          variant="outline" 
          size="sm"
          onClick={() => handleNavigation('repayment')}
        >
          View Full Repayment Options
        </Button>
      </Card>

      {/* Connected Accounts */}
      <Card className="p-4 md:p-5">
        <div className="flex items-center justify-between mb-3 md:mb-4">
          <h3 className="text-sm md:text-base">Connected Accounts</h3>
          <Button 
            variant="outline" 
            size="sm" 
            className="text-[10px] md:text-xs h-7 md:h-8 px-2 md:px-3"
            onClick={() => handleNavigation('addAccount')}
          >
            + Add Account
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { bank: 'Wema Bank (ALAT)', balance: 1850000, type: 'Primary' },
            { bank: 'First Bank', balance: 980000, type: 'Secondary' },
            { bank: 'GTBank', balance: 2170000, type: 'Secondary' },
          ].map((account, index) => (
            <Card key={index} className="p-3 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <div className="w-7 h-7 md:w-8 md:h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary text-xs md:text-sm">{account.bank[0]}</span>
                </div>
                <Badge variant="secondary" className="text-[10px] md:text-xs">{account.type}</Badge>
              </div>
              <p className="text-[10px] md:text-xs mb-2 truncate">{account.bank}</p>
              <p className="font-mono text-xs md:text-sm">₦{account.balance.toLocaleString('en-NG')}</p>
            </Card>
          ))}
        </div>
      </Card>

      {/* Loan Application Modal */}
      <Dialog open={showLoanModal} onOpenChange={setShowLoanModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply for Business Loan</DialogTitle>
            <DialogDescription>
              You're eligible for up to ₦{creditData.eligibleLoan.toLocaleString('en-NG')}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Loan Amount</Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter amount"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                max={creditData.eligibleLoan}
              />
              <p className="text-xs text-muted-foreground">
                Maximum eligible: ₦{creditData.eligibleLoan.toLocaleString('en-NG')}
              </p>
            </div>
            {loanAmount && parseFloat(loanAmount) > 0 && (
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-3">
                <p className="text-sm mb-2">Suggested Repayment Plan:</p>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p>• Duration: 12 months</p>
                  <p>• Weekly payment: ₦{((parseFloat(loanAmount) * 1.1) / 52).toLocaleString('en-NG')}</p>
                  <p>• Interest rate: 10% per annum</p>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLoanModal(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleApplyLoan} 
              disabled={!loanAmount || parseFloat(loanAmount) > creditData.eligibleLoan || applying}
            >
              {applying ? 'Submitting...' : 'Submit Application'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
