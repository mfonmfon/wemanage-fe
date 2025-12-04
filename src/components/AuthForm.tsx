import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

interface AuthFormProps {
  role: 'sme' | 'bank';
  onSuccess: (token: string, name: string, role: 'sme' | 'bank') => void;
  onBack: () => void;
}

export function AuthForm({ role, onSuccess, onBack }: AuthFormProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    companyName: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate authentication delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Generate mock token
      const mockToken = `mock-token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      if (isLogin) {
        // Simulated login
        const name = role === 'bank' ? 'Wema Bank Officer' : 'Business Owner';
        onSuccess(mockToken, name, role);
        toast.success('Login successful!');
      } else {
        // Simulated signup
        const name = role === 'sme' ? formData.companyName : formData.name;
        onSuccess(mockToken, name, role);
        toast.success('Account created successfully!');
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      toast.error(error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary px-4 overflow-x-hidden">
      <div className="w-full max-w-md">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <Card className="p-8">
          <div className="text-center mb-8">
            <h1 className="mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
            <p className="text-muted-foreground">
              {role === 'sme' 
                ? 'Access your loan applications and credit insights' 
                : 'Manage your lending operations'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name">
                  {role === 'sme' ? 'Company Name' : 'Full Name'}
                </Label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={role === 'sme' ? formData.companyName : formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      [role === 'sme' ? 'companyName' : 'name']: e.target.value,
                    })
                  }
                  placeholder={role === 'sme' ? 'Acme Corp Ltd' : 'John Doe'}
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="••••••••"
                minLength={6}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Processing...' : isLogin ? 'Login' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-primary hover:underline"
            >
              {isLogin
                ? "Don't have an account? Sign up"
                : 'Already have an account? Login'}
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
