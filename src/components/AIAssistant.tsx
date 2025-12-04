import { useState } from 'react';
import { MessageCircle, X, Send, Mic } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Hello! I\'m your WeManage AI lending advisor. I can help you understand your credit score, loan eligibility, repayment options, and fraud alerts. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = getAIResponse(input);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponse,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);

    setInput('');
  };

  const getAIResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('credit score') || lowerQuery.includes('score')) {
      return 'Your current credit score is 82/100 (Excellent). This is based on your revenue stability (Grade A), consistent payroll, and low default risk (3.2%). Adding more bank accounts or maintaining steady income can improve your score further.';
    }
    
    if (lowerQuery.includes('loan') || lowerQuery.includes('eligib') || lowerQuery.includes('borrow')) {
      return 'Based on your AI credit assessment, you\'re eligible for up to ₦5,000,000. Your strong revenue grade (A) and low default risk (3.2%) qualify you for favorable terms. The recommended repayment is weekly at ₦115,000 over 12 months.';
    }

    if (lowerQuery.includes('repay') || lowerQuery.includes('payment')) {
      return 'Your repayment schedule is dynamically generated based on your cash flow. The AI suggests weekly payments of ₦115,000. If your income drops, the system will automatically adjust to partial payments to avoid defaults.';
    }

    if (lowerQuery.includes('fraud') || lowerQuery.includes('alert') || lowerQuery.includes('risk')) {
      return 'No fraud alerts detected on your account. Our AI continuously monitors for ghost accounts, income volatility, and payroll mismatches. Your financial patterns are consistent and low-risk.';
    }

    if (lowerQuery.includes('account') || lowerQuery.includes('bank')) {
      return 'You have 3 accounts connected via Open Banking: Wema Bank (ALAT) as primary, First Bank and GTBank as secondary. Adding more accounts gives the AI a fuller picture and can increase your eligible loan amount.';
    }

    if (lowerQuery.includes('approval') || lowerQuery.includes('application')) {
      return 'Loan applications typically get AI pre-approval within 2 minutes. Bank officers review flagged cases. With your score of 82/100, your approval chances are excellent. The process is fully tracked on blockchain for transparency.';
    }

    if (lowerQuery.includes('how') || lowerQuery.includes('work')) {
      return 'WeManage uses Open Banking to access your financial data, then AI analyzes revenue, expenses, and payroll to calculate your credit score, default risk, and eligible loan amount. The whole process is automated and takes just minutes.';
    }
    
    return 'I can help you with: loan eligibility, credit score details, repayment schedules, fraud alerts, connecting accounts, or application status. What would you like to know more about?';
  };

  return (
    <>
      {/* Floating Button */}
      <Button
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 h-12 w-12 md:h-14 md:w-14 rounded-full shadow-lg z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-5 w-5 md:h-6 md:w-6" /> : <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-20 right-4 md:bottom-24 md:right-6 w-[calc(100vw-2rem)] max-w-[400px] h-[500px] md:h-[500px] shadow-xl z-50 flex flex-col">
          <div className="p-3 md:p-4 border-b">
            <h3 className="text-base md:text-lg">AI Financial Advisor</h3>
            <p className="text-muted-foreground text-xs md:text-sm">Ask me anything about your finances</p>
          </div>

          <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[80%] rounded-lg p-2 md:p-3 ${
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-xs md:text-sm">{message.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 md:p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your question..."
                className="text-sm"
              />
              <Button size="icon" variant="ghost" className="h-9 w-9 md:h-10 md:w-10 shrink-0">
                <Mic className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
              <Button size="icon" onClick={handleSend} className="h-9 w-9 md:h-10 md:w-10 shrink-0">
                <Send className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
            </div>
            <p className="text-muted-foreground text-[10px] md:text-xs mt-2">Supports English & Yoruba</p>
          </div>
        </Card>
      )}
    </>
  );
}