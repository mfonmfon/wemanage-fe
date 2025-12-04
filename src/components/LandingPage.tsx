import { ArrowRight, Shield, TrendingUp, Lock, CheckCircle, Zap, Smartphone, Users, BarChart3, FileCheck, Globe, Wallet, PieChart, CreditCard, Building2, DollarSign, AlertTriangle, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import logoLightMode from 'figma:asset/7d87694cd2ad405bd923abc02337a3dcdff1425d.png';
import logoDarkMode from 'figma:asset/65671f4230f85d8a1993990d2cc7985092a3adba.png';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-[#121214] overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-[#121214] border-b border-border backdrop-blur-sm bg-white/95 dark:bg-[#121214]/95">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center">
              <img src={logoLightMode} alt="WeManage Logo" className="h-8 md:h-10 w-auto dark:hidden" />
              <img src={logoDarkMode} alt="WeManage Logo" className="h-8 md:h-10 w-auto hidden dark:block" />
            </div>
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">How it works</a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
            </nav>
            <div className="flex items-center gap-2 md:gap-3">
              <Button
                onClick={onGetStarted}
                variant="outline"
                size="sm"
                className="text-xs md:text-sm h-8 md:h-9 px-2 md:px-4"
              >
                <span className="hidden sm:inline">Bank </span>Login
              </Button>
              <Button
                onClick={onGetStarted}
                className="bg-[#4A005E] hover:bg-[#370046] text-white text-xs md:text-sm h-8 md:h-9 px-2 md:px-4"
                size="sm"
              >
                <span className="hidden sm:inline">SME </span>Apply<span className="hidden md:inline"> for Loan</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 lg:gap-20 items-center">
            
            {/* Left Column - Content */}
            <div className="max-w-xl">
              <Badge className="mb-6 md:mb-8 bg-[#4A005E] hover:bg-[#370046] text-white text-xs md:text-sm">
                Powered by Wema Bank
              </Badge>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-6 md:mb-8 leading-[1.1]">
                Automated Lending Intelligence for SMEs
              </h1>
              
              <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-8 md:mb-10 leading-relaxed">
                WeManage gives banks the full financial picture needed to lend safely and instantly.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-8 md:mb-12">
                <Button
                  size="lg"
                  onClick={onGetStarted}
                  className="bg-[#4A005E] hover:bg-[#370046] text-white h-11 md:h-12 px-6 md:px-8 text-sm md:text-base"
                >
                  SME Apply for Loan
                  <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={onGetStarted}
                  className="h-11 md:h-12 px-6 md:px-8 text-sm md:text-base border-2"
                >
                  Bank Login
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-8">
                <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                  <Shield className="h-4 w-4 md:h-5 md:w-5 text-[#4A005E] flex-shrink-0" />
                  <span>AI-powered scoring</span>
                </div>
                <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-600 flex-shrink-0" />
                  <span>Instant approvals</span>
                </div>
              </div>
            </div>

            {/* Right Column - Dashboard Mockup */}
            <div className="relative lg:ml-auto overflow-hidden">
              <div className="relative w-full max-w-[600px]">
                {/* Main Credit Score Card */}
                <Card className="relative z-10 p-8 bg-gradient-to-br from-[#4A005E] to-[#370046] border-0 shadow-xl">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <p className="text-white/70 text-sm mb-2">Credit Score</p>
                      <p className="text-4xl lg:text-5xl text-white mb-1">82/100</p>
                      <p className="text-white/60 text-sm">Excellent creditworthiness</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <p className="text-white/70 text-xs mb-1">Eligible Loan</p>
                      <p className="text-xl text-white">₦5,000,000</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <p className="text-white/70 text-xs mb-1">Default Risk</p>
                      <p className="text-xl text-white">3.2%</p>
                    </div>
                  </div>
                </Card>

                {/* Secondary Cards */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <Card className="p-6 border-2 shadow-md">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[#E847AE]/10 flex items-center justify-center">
                        <BarChart3 className="h-5 w-5 text-[#E847AE]" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Revenue Grade</p>
                        <p className="text-2xl text-[#4A005E]">A</p>
                      </div>
                    </div>
                    <Badge className="bg-green-50 text-green-700 hover:bg-green-50 text-xs">
                      Very Stable
                    </Badge>
                  </Card>

                  <Card className="p-6 border-2 shadow-md">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[#4A005E]/10 flex items-center justify-center">
                        <Clock className="h-5 w-5 text-[#4A005E]" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Approval</p>
                        <p className="text-2xl text-[#4A005E]">2 min</p>
                      </div>
                    </div>
                    <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 text-xs">
                      Automated
                    </Badge>
                  </Card>
                </div>

                {/* Background decoration */}
                <div className="absolute -top-10 -right-10 w-72 h-72 bg-gradient-to-br from-[#4A005E]/5 to-[#E847AE]/5 rounded-full blur-3xl -z-10" />
                <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-gradient-to-tr from-[#E847AE]/5 to-[#4A005E]/5 rounded-full blur-3xl -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 dark:bg-[#1a1a1c] py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 text-center">
            <div>
              <p className="text-3xl md:text-4xl lg:text-5xl mb-2 md:mb-3 text-[#4A005E]">₦50B+</p>
              <p className="text-muted-foreground text-sm md:text-base lg:text-lg">Loans Disbursed</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl lg:text-5xl mb-2 md:mb-3 text-[#4A005E]">15K+</p>
              <p className="text-muted-foreground text-sm md:text-base lg:text-lg">SMEs Funded</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl lg:text-5xl mb-2 md:mb-3 text-[#4A005E]">98%</p>
              <p className="text-muted-foreground text-sm md:text-base lg:text-lg">Repayment Success</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-12 md:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12 lg:mb-16 max-w-3xl mx-auto">
            <h2 className="mb-4 md:mb-6 text-xl md:text-2xl lg:text-3xl">How WeManage Works</h2>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground">
              Get instant loan eligibility with AI-powered credit scoring
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <Card className="p-6 md:p-8 text-center border-2 hover:shadow-lg transition-all hover:border-[#4A005E]/20">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#4A005E]/10 flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Shield className="h-6 w-6 md:h-8 md:w-8 text-[#4A005E]" />
              </div>
              <h3 className="mb-3 md:mb-4 text-sm md:text-base">Connect your bank accounts securely via Open Banking</h3>
              <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                Link all your business accounts for real-time financial insights
              </p>
            </Card>

            <Card className="p-6 md:p-8 text-center border-2 hover:shadow-lg transition-all hover:border-[#E847AE]/20">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#E847AE]/10 flex items-center justify-center mx-auto mb-4 md:mb-6">
                <BarChart3 className="h-6 w-6 md:h-8 md:w-8 text-[#E847AE]" />
              </div>
              <h3 className="mb-3 md:mb-4 text-sm md:text-base">AI analyzes your revenue, expenses, and payroll</h3>
              <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                Our AI engine calculates your creditworthiness and default risk
              </p>
            </Card>

            <Card className="p-6 md:p-8 text-center border-2 hover:shadow-lg transition-all hover:border-[#4A005E]/20">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#4A005E]/10 flex items-center justify-center mx-auto mb-4 md:mb-6">
                <CheckCircle className="h-6 w-6 md:h-8 md:w-8 text-[#4A005E]" />
              </div>
              <h3 className="mb-3 md:mb-4 text-sm md:text-base">Get instant loan eligibility, smart repayment plans, and fraud protection</h3>
              <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                Dynamic repayment schedules that adapt to your cash flow
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gray-50 dark:bg-[#1a1a1c] py-12 md:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12 lg:mb-16 max-w-3xl mx-auto">
            <h2 className="mb-4 md:mb-6 text-xl md:text-2xl lg:text-3xl">Complete Lending Automation</h2>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground">
              Everything banks need to lend safely and SMEs need to grow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Card className="p-6 md:p-8 bg-white hover:shadow-lg transition-shadow">
              <TrendingUp className="h-8 w-8 md:h-10 md:w-10 text-[#4A005E] mb-4 md:mb-6" />
              <h3 className="mb-3 md:mb-4 text-sm md:text-base">Real-time AI scoring of your SME</h3>
              <p className="text-muted-foreground leading-relaxed mb-4 md:mb-6 text-xs md:text-sm">
                Automated credit assessment using live transaction data from all connected accounts
              </p>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-600 flex-shrink-0" />
                <span className="text-xs md:text-sm text-muted-foreground">Updated in real-time</span>
              </div>
            </Card>

            <Card className="p-6 md:p-8 bg-white hover:shadow-lg transition-shadow">
              <Clock className="h-8 w-8 md:h-10 md:w-10 text-[#E847AE] mb-4 md:mb-6" />
              <h3 className="mb-3 md:mb-4 text-sm md:text-base">Automated, dynamic repayment suggestions</h3>
              <p className="text-muted-foreground leading-relaxed mb-4 md:mb-6 text-xs md:text-sm">
                Smart repayment schedules that adjust based on your income fluctuations
              </p>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-600 flex-shrink-0" />
                <span className="text-xs md:text-sm text-muted-foreground">Partial payments supported</span>
              </div>
            </Card>

            <Card className="p-6 md:p-8 bg-white hover:shadow-lg transition-shadow">
              <AlertTriangle className="h-8 w-8 md:h-10 md:w-10 text-[#4A005E] mb-4 md:mb-6" />
              <h3 className="mb-3 md:mb-4 text-sm md:text-base">Fraud detection and early warnings</h3>
              <p className="text-muted-foreground leading-relaxed mb-4 md:mb-6 text-xs md:text-sm">
                AI-powered detection of ghost accounts, income volatility, and payroll mismatches
              </p>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-600 flex-shrink-0" />
                <span className="text-xs md:text-sm text-muted-foreground">Real-time alerts</span>
              </div>
            </Card>

            <Card className="p-6 md:p-8 bg-white hover:shadow-lg transition-shadow">
              <FileCheck className="h-8 w-8 md:h-10 md:w-10 text-[#E847AE] mb-4 md:mb-6" />
              <h3 className="mb-3 md:mb-4 text-sm md:text-base">Blockchain-logged audit trail of all key actions</h3>
              <p className="text-muted-foreground leading-relaxed mb-4 md:mb-6 text-xs md:text-sm">
                Tamper-proof logging of loan approvals, rejections, and repayment updates
              </p>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-600 flex-shrink-0" />
                <span className="text-xs md:text-sm text-muted-foreground">Complete transparency</span>
              </div>
            </Card>

            <Card className="p-6 md:p-8 bg-white hover:shadow-lg transition-shadow">
              <Building2 className="h-8 w-8 md:h-10 md:w-10 text-[#4A005E] mb-4 md:mb-6" />
              <h3 className="mb-3 md:mb-4 text-sm md:text-base">ALAT Integration</h3>
              <p className="text-muted-foreground leading-relaxed mb-4 md:mb-6 text-xs md:text-sm">
                Existing Wema Bank customers get enhanced scoring with payroll visibility
              </p>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-600 flex-shrink-0" />
                <span className="text-xs md:text-sm text-muted-foreground">Faster approvals</span>
              </div>
            </Card>

            <Card className="p-6 md:p-8 bg-white hover:shadow-lg transition-shadow">
              <DollarSign className="h-8 w-8 md:h-10 md:w-10 text-[#E847AE] mb-4 md:mb-6" />
              <h3 className="mb-3 md:mb-4 text-sm md:text-base">Dynamic loan amounts</h3>
              <p className="text-muted-foreground leading-relaxed mb-4 md:mb-6 text-xs md:text-sm">
                AI calculates maximum eligible loan based on your full financial picture
              </p>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-600 flex-shrink-0" />
                <span className="text-xs md:text-sm text-muted-foreground">No manual underwriting</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="about" className="py-12 md:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-[#4A005E] via-[#370046] to-[#E847AE] p-8 md:p-12 lg:p-16 text-center">
              <div className="relative z-10">
                <h2 className="text-white mb-4 md:mb-6 text-xl md:text-2xl lg:text-3xl">Built for trust. Powered by Wema Bank.</h2>
                <p className="text-base md:text-lg lg:text-xl text-white/90 mb-6 md:mb-8 lg:mb-10 max-w-2xl mx-auto leading-relaxed">
                  WeManage is an AI-powered SME lending platform that gives banks the complete financial 
                  picture to lend safely and instantly, while helping SMEs access the capital they need to grow.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
                  <Button
                    size="lg"
                    onClick={onGetStarted}
                    className="bg-white text-[#4A005E] hover:bg-white/90 h-10 md:h-11 lg:h-12 px-6 md:px-8 text-sm md:text-base"
                  >
                    Apply for Loan
                    <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
                  </Button>
                  <Button
                    size="lg"
                    onClick={onGetStarted}
                    variant="outline"
                    className="h-10 md:h-11 lg:h-12 px-6 md:px-8 border-2 border-white text-white hover:bg-white/10 text-sm md:text-base"
                  >
                    Bank Portal
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 dark:bg-[#1a1a1c] py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-2 md:gap-3 text-center sm:text-left">
              <img src={logoLightMode} alt="WeManage Logo" className="h-6 md:h-8 w-auto dark:hidden" />
              <img src={logoDarkMode} alt="WeManage Logo" className="h-6 md:h-8 w-auto hidden dark:block" />
              <span className="text-muted-foreground text-xs md:text-sm">Automated Lending Intelligence for SMEs</span>
            </div>
            <div className="flex items-center gap-4 md:gap-6">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-xs md:text-sm">Terms</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-xs md:text-sm">Privacy</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-xs md:text-sm">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}