import { useState } from 'react';
import { TrendingUp, AlertTriangle, CheckCircle, X, Edit, BarChart3, Clock, Shield, FileCheck, Users, DollarSign } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { toast } from 'sonner';

interface BankDashboardProps {
  onNavigate: (view: string) => void;
  accessToken: string;
}

interface LoanApplication {
  id: string;
  smeName: string;
  creditScore: number;
  revenueGrade: string;
  defaultRisk: number;
  requestedAmount: number;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

interface PortfolioMetrics {
  totalDisbursed: number;
  activeSMEs: number;
  repaymentRate: number;
  averageScore: number;
}

export function BankDashboard({ onNavigate, accessToken }: BankDashboardProps) {
  const [applications, setApplications] = useState<LoanApplication[]>([
    {
      id: '1',
      smeName: 'TechVentures Ltd',
      creditScore: 85,
      revenueGrade: 'A',
      defaultRisk: 2.5,
      requestedAmount: 5000000,
      status: 'pending',
      submittedAt: '2 hours ago',
    },
    {
      id: '2',
      smeName: 'Fashion Hub Nigeria',
      creditScore: 72,
      revenueGrade: 'B',
      defaultRisk: 5.8,
      requestedAmount: 2500000,
      status: 'pending',
      submittedAt: '5 hours ago',
    },
    {
      id: '3',
      smeName: 'Agro Solutions',
      creditScore: 68,
      revenueGrade: 'B',
      defaultRisk: 7.2,
      requestedAmount: 3200000,
      status: 'pending',
      submittedAt: '1 day ago',
    },
  ]);
  
  const [portfolioMetrics, setPortfolioMetrics] = useState<PortfolioMetrics>({
    totalDisbursed: 50000000000,
    activeSMEs: 15234,
    repaymentRate: 98.2,
    averageScore: 76,
  });

  const [selectedApp, setSelectedApp] = useState<LoanApplication | null>(null);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [editedAmount, setEditedAmount] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleApprove = async (app: LoanApplication) => {
    setProcessing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setApplications(prev => 
        prev.map(a => a.id === app.id ? { ...a, status: 'approved' } : a)
      );
      alert(`Loan approved for ${app.smeName} - ₦${app.requestedAmount.toLocaleString('en-NG')}`);
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!selectedApp || !rejectReason) return;
    
    setProcessing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setApplications(prev => 
        prev.map(a => a.id === selectedApp.id ? { ...a, status: 'rejected' } : a)
      );
      setShowRejectDialog(false);
      setRejectReason('');
      setSelectedApp(null);
      alert(`Loan rejected for ${selectedApp.smeName}`);
    } finally {
      setProcessing(false);
    }
  };

  const handleEditAmount = async () => {
    if (!selectedApp || !editedAmount) return;

    setProcessing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setApplications(prev => 
        prev.map(a => a.id === selectedApp.id ? { ...a, requestedAmount: parseFloat(editedAmount) } : a)
      );
      setShowEditDialog(false);
      setEditedAmount('');
      setSelectedApp(null);
      alert(`Loan amount updated for ${selectedApp.smeName}`);
    } finally {
      setProcessing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return <Badge className="bg-green-50 text-green-700 hover:bg-green-50 text-xs">Excellent</Badge>;
    if (score >= 60) return <Badge className="bg-yellow-50 text-yellow-700 hover:bg-yellow-50 text-xs">Good</Badge>;
    return <Badge className="bg-red-50 text-red-700 hover:bg-red-50 text-xs">Fair</Badge>;
  };

  const getRiskBadge = (risk: number) => {
    if (risk < 5) return <Badge className="bg-green-50 text-green-700 hover:bg-green-50 text-xs">Low Risk</Badge>;
    if (risk < 10) return <Badge className="bg-yellow-50 text-yellow-700 hover:bg-yellow-50 text-xs">Medium Risk</Badge>;
    return <Badge className="bg-red-50 text-red-700 hover:bg-red-50 text-xs">High Risk</Badge>;
  };

  const pendingApplications = applications.filter(a => a.status === 'pending');

  const handleNavigation = (view: string) => {
    const messages: Record<string, string> = {
      'audit': '🔐 Opening Full Audit Trail...',
      'review': '📋 Opening Application Review...',
      'investigate': '🔍 Opening Investigation...',
      'details': '📊 Opening Details...',
      'terms': '📝 Opening Terms Adjustment...',
      'clarification': '📧 Sending Clarification Request...',
      'verify': '✓ Verifying Data...',
      'reschedule': '📅 Opening Reschedule Options...',
      'notify': '🔔 Sending Notification to SME...',
    };
    
    toast.info(messages[view] || 'Navigating...');
    // In production, this would navigate to actual pages
  };

  return (
    <div className="container mx-auto px-4 py-4 md:py-8 max-w-7xl overflow-x-hidden">
      {/* Welcome Message */}
      <div className="mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl">Bank Lending Dashboard</h2>
        <p className="text-muted-foreground text-xs md:text-sm">Manage SME loan applications and portfolio</p>
      </div>

      {/* Portfolio Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
        <Card className="p-3 md:p-5">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            <Badge variant="outline" className="text-[10px] md:text-xs">Total</Badge>
          </div>
          <p className="text-lg md:text-2xl font-mono mb-1">₦{(portfolioMetrics.totalDisbursed / 1000000000).toFixed(1)}B</p>
          <p className="text-[10px] md:text-xs text-muted-foreground">Total Disbursed</p>
        </Card>

        <Card className="p-3 md:p-5">
          <div className="flex items-center justify-between mb-2">
            <Users className="h-4 w-4 md:h-5 md:w-5 text-accent" />
            <Badge variant="outline" className="text-[10px] md:text-xs">Active</Badge>
          </div>
          <p className="text-lg md:text-2xl font-mono mb-1">{portfolioMetrics.activeSMEs.toLocaleString()}</p>
          <p className="text-[10px] md:text-xs text-muted-foreground">Active SMEs</p>
        </Card>

        <Card className="p-3 md:p-5">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-600" />
            <Badge className="bg-green-50 text-green-700 hover:bg-green-50 text-[10px] md:text-xs">Excellent</Badge>
          </div>
          <p className="text-lg md:text-2xl font-mono mb-1">{portfolioMetrics.repaymentRate}%</p>
          <p className="text-[10px] md:text-xs text-muted-foreground">Repayment Rate</p>
        </Card>

        <Card className="p-3 md:p-5">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            <Badge variant="outline" className="text-[10px] md:text-xs">Avg</Badge>
          </div>
          <p className="text-lg md:text-2xl font-mono mb-1">{portfolioMetrics.averageScore}</p>
          <p className="text-[10px] md:text-xs text-muted-foreground">Average Credit Score</p>
        </Card>
      </div>

      <Tabs defaultValue="applications" className="space-y-4 md:space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 max-w-2xl">
          <TabsTrigger value="applications" className="text-xs md:text-sm">
            <span className="hidden md:inline">Applications </span>({pendingApplications.length})
          </TabsTrigger>
          <TabsTrigger value="portfolio" className="text-xs md:text-sm">Portfolio</TabsTrigger>
          <TabsTrigger value="alerts" className="text-xs md:text-sm">Alerts</TabsTrigger>
          <TabsTrigger value="audit" className="text-xs md:text-sm"><span className="hidden md:inline">Audit </span>Trail</TabsTrigger>
        </TabsList>

        {/* Loan Applications Pipeline */}
        <TabsContent value="applications" className="space-y-3 md:space-y-4">
          <Card className="p-4 md:p-5">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <h3 className="text-sm md:text-base">Pending Loan Applications</h3>
              <Badge variant="secondary" className="text-xs">{pendingApplications.length} pending</Badge>
            </div>
            {pendingApplications.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
                <p className="text-muted-foreground">No pending applications</p>
              </div>
            ) : (
              <div className="space-y-3 md:space-y-4">
                {pendingApplications.map((app) => (
                  <Card key={app.id} className="p-3 md:p-4 border-2">
                    <div className="flex flex-col md:flex-row items-start justify-between mb-3 gap-3">
                      <div className="flex-1">
                        <h4 className="mb-1 text-sm md:text-base">{app.smeName}</h4>
                        <p className="text-xs text-muted-foreground">Submitted {app.submittedAt}</p>
                      </div>
                      <div className="flex gap-1 md:gap-2 w-full md:w-auto">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 md:h-8 text-xs flex-1 md:flex-none px-2"
                          onClick={() => {
                            setSelectedApp(app);
                            setEditedAmount(app.requestedAmount.toString());
                            setShowEditDialog(true);
                          }}
                        >
                          <Edit className="h-3 w-3 md:mr-1" />
                          <span className="hidden md:inline">Edit</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 md:h-8 text-xs text-red-600 hover:text-red-700 flex-1 md:flex-none px-2"
                          onClick={() => {
                            setSelectedApp(app);
                            setShowRejectDialog(true);
                          }}
                        >
                          <X className="h-3 w-3 md:mr-1" />
                          <span className="hidden md:inline">Reject</span>
                        </Button>
                        <Button
                          size="sm"
                          className="h-7 md:h-8 text-xs bg-green-600 hover:bg-green-700 flex-1 md:flex-none px-2"
                          onClick={() => handleApprove(app)}
                          disabled={processing}
                        >
                          <CheckCircle className="h-3 w-3 md:mr-1" />
                          <span className="hidden md:inline">Approve</span>
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                      <div>
                        <p className="text-[10px] md:text-xs text-muted-foreground mb-1">Requested Amount</p>
                        <p className="font-mono text-xs md:text-sm">₦{app.requestedAmount.toLocaleString('en-NG')}</p>
                      </div>
                      <div>
                        <p className="text-[10px] md:text-xs text-muted-foreground mb-1">Credit Score</p>
                        <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
                          <p className={`font-mono text-xs md:text-sm ${getScoreColor(app.creditScore)}`}>
                            {app.creditScore}/100
                          </p>
                          {getScoreBadge(app.creditScore)}
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] md:text-xs text-muted-foreground mb-1">Revenue Grade</p>
                        <Badge variant="secondary" className="text-xs md:text-sm">{app.revenueGrade}</Badge>
                      </div>
                      <div>
                        <p className="text-[10px] md:text-xs text-muted-foreground mb-1">Default Risk</p>
                        <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
                          <p className="font-mono text-xs md:text-sm">{app.defaultRisk}%</p>
                          {getRiskBadge(app.defaultRisk)}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Portfolio Health */}
        <TabsContent value="portfolio" className="space-y-3 md:space-y-4">
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <Card className="p-4 md:p-5">
              <h3 className="mb-3 md:mb-4 text-sm md:text-base">Loan Distribution by Risk</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Low Risk ({'<'}5%)</span>
                    <span className="text-sm font-mono">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Medium Risk (5-10%)</span>
                    <span className="text-sm font-mono">28%</span>
                  </div>
                  <Progress value={28} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">High Risk ({'>'}10%)</span>
                    <span className="text-sm font-mono">7%</span>
                  </div>
                  <Progress value={7} className="h-2" />
                </div>
              </div>
            </Card>

            <Card className="p-4 md:p-5">
              <h3 className="mb-3 md:mb-4 text-sm md:text-base">Revenue Stability Distribution</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Grade A (Excellent)</span>
                    <span className="text-sm font-mono">42%</span>
                  </div>
                  <Progress value={42} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Grade B (Good)</span>
                    <span className="text-sm font-mono">38%</span>
                  </div>
                  <Progress value={38} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Grade C-F (Fair-Poor)</span>
                    <span className="text-sm font-mono">20%</span>
                  </div>
                  <Progress value={20} className="h-2" />
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-4 md:p-5">
            <h3 className="mb-3 md:mb-4 text-sm md:text-base">Repayment Success Rates</h3>
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              <div className="text-center p-3 md:p-4 bg-green-50 rounded-lg">
                <p className="text-xl md:text-3xl font-mono text-green-600 mb-1">98.2%</p>
                <p className="text-[10px] md:text-sm text-muted-foreground">On-time</p>
              </div>
              <div className="text-center p-3 md:p-4 bg-yellow-50 rounded-lg">
                <p className="text-xl md:text-3xl font-mono text-yellow-600 mb-1">1.5%</p>
                <p className="text-[10px] md:text-sm text-muted-foreground">Delayed</p>
              </div>
              <div className="text-center p-3 md:p-4 bg-red-50 rounded-lg">
                <p className="text-xl md:text-3xl font-mono text-red-600 mb-1">0.3%</p>
                <p className="text-[10px] md:text-sm text-muted-foreground">Defaults</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Alerts / Fraud Detection */}
        <TabsContent value="alerts" className="space-y-3 md:space-y-4">
          <Card className="p-4 md:p-5">
            <h3 className="mb-3 md:mb-4 text-sm md:text-base">Fraud Alerts & Risk Warnings</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2 md:gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertTriangle className="h-4 w-4 md:h-5 md:w-5 text-red-600 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs md:text-sm mb-1">Ghost Account Detected</h4>
                  <p className="text-[10px] md:text-xs text-muted-foreground mb-2">
                    Anomalous pattern in "Retail Solutions Ltd" - Account shows revenue spikes without corresponding vendor payments
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button size="sm" variant="outline" className="h-7 text-[10px] md:text-xs" onClick={() => handleNavigation('review')}>Review Application</Button>
                    <Button size="sm" variant="outline" className="h-7 text-[10px] md:text-xs" onClick={() => handleNavigation('investigate')}>Flag for Investigation</Button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 md:gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertTriangle className="h-4 w-4 md:h-5 md:w-5 text-yellow-600 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs md:text-sm mb-1">Income Volatility Warning</h4>
                  <p className="text-[10px] md:text-xs text-muted-foreground mb-2">
                    "TechHub Services" shows 45% revenue fluctuation over past 3 months - recommend closer monitoring
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button size="sm" variant="outline" className="h-7 text-[10px] md:text-xs" onClick={() => handleNavigation('details')}>View Details</Button>
                    <Button size="sm" variant="outline" className="h-7 text-[10px] md:text-xs" onClick={() => handleNavigation('terms')}>Adjust Terms</Button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 md:gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <AlertTriangle className="h-4 w-4 md:h-5 md:w-5 text-orange-600 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs md:text-sm mb-1">Payroll Mismatch</h4>
                  <p className="text-[10px] md:text-xs text-muted-foreground mb-2">
                    "Fashion Enterprises" reported 15 employees but payroll data shows only 8 consistent payments
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button size="sm" variant="outline" className="h-7 text-[10px] md:text-xs" onClick={() => handleNavigation('clarification')}>Request Clarification</Button>
                    <Button size="sm" variant="outline" className="h-7 text-[10px] md:text-xs" onClick={() => handleNavigation('verify')}>Verify Data</Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4 md:p-5">
            <h3 className="mb-3 md:mb-4 text-sm md:text-base">Repayment Tracker</h3>
            <div className="space-y-3">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between p-3 border rounded-lg gap-2">
                <div className="flex-1">
                  <p className="text-xs md:text-sm mb-1">Agro Solutions</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground">Next payment: Jan 15, 2025 - ₦125,000</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="h-7 text-[10px] md:text-xs flex-1 md:flex-none" onClick={() => handleNavigation('reschedule')}>Reschedule</Button>
                  <Button size="sm" variant="outline" className="h-7 text-[10px] md:text-xs flex-1 md:flex-none" onClick={() => handleNavigation('notify')}>Notify SME</Button>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Audit Trail */}
        <TabsContent value="audit" className="space-y-3 md:space-y-4">
          <Card className="p-4 md:p-5">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <h3 className="text-sm md:text-base">Blockchain Audit Trail</h3>
              <Badge variant="outline" className="flex items-center gap-1">
                <Shield className="h-3 w-3" />
                Tamper-Proof
              </Badge>
            </div>
            <div className="space-y-3">
              {[
                { action: 'Loan Approved', sme: 'TechVentures Ltd', amount: '₦5,000,000', timestamp: '2 hours ago', hash: '0x7f8a...' },
                { action: 'Repayment Schedule Updated', sme: 'Fashion Hub Nigeria', amount: 'Dynamic Plan', timestamp: '5 hours ago', hash: '0x3c2b...' },
                { action: 'Fraud Alert Logged', sme: 'Retail Solutions Ltd', amount: 'Investigation', timestamp: '1 day ago', hash: '0x9e4d...' },
              ].map((entry, index) => (
                <div key={index} className="flex items-start gap-2 md:gap-3 p-3 border rounded-lg">
                  <FileCheck className="h-4 w-4 md:h-5 md:w-5 text-primary mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-1 gap-1">
                      <h4 className="text-xs md:text-sm">{entry.action}</h4>
                      <Badge variant="outline" className="text-[10px] md:text-xs w-fit">{entry.timestamp}</Badge>
                    </div>
                    <p className="text-[10px] md:text-xs text-muted-foreground mb-1">
                      SME: {entry.sme} | Amount: {entry.amount}
                    </p>
                    <p className="text-[10px] md:text-xs font-mono text-muted-foreground break-all">
                      Block Hash: {entry.hash}...
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4" variant="outline" size="sm" onClick={() => handleNavigation('audit')}>
              View Full Audit Trail
            </Button>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Loan Application</DialogTitle>
            <DialogDescription>
              Rejecting loan for {selectedApp?.smeName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Rejection (Required)</Label>
              <Textarea
                id="reason"
                placeholder="Enter detailed reason for rejection..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRejectDialog(false)}>
              Cancel
            </Button>
            <Button 
              variant="destructive"
              onClick={handleReject} 
              disabled={!rejectReason || processing}
            >
              {processing ? 'Processing...' : 'Confirm Rejection'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Amount Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Loan Amount</DialogTitle>
            <DialogDescription>
              Adjust loan amount for {selectedApp?.smeName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="editAmount">New Loan Amount</Label>
              <Input
                id="editAmount"
                type="number"
                placeholder="Enter new amount"
                value={editedAmount}
                onChange={(e) => setEditedAmount(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Original request: ₦{selectedApp?.requestedAmount.toLocaleString('en-NG')}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleEditAmount} 
              disabled={!editedAmount || processing}
            >
              {processing ? 'Updating...' : 'Update Amount'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}