import { useState } from 'react';
import { Button } from '../../ui/button';
import { Card } from '../../ui/card';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { ArrowRight } from 'lucide-react';

interface BusinessInfoProps {
  onNext: (data: {
    businessName: string;
    businessEmail: string;
    phone: string;
    businessType: string;
    password: string;
  }) => void;
}

export function BusinessInfo({ onNext }: BusinessInfoProps) {
  const [formData, setFormData] = useState({
    businessName: '',
    businessEmail: '',
    phone: '',
    businessType: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.businessName) newErrors.businessName = 'Business name is required';
    if (!formData.businessEmail) {
      newErrors.businessEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.businessEmail)) {
      newErrors.businessEmail = 'Email format is invalid';
    }
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.businessType) newErrors.businessType = 'Business type is required';
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onNext({
        businessName: formData.businessName,
        businessEmail: formData.businessEmail,
        phone: formData.phone,
        businessType: formData.businessType,
        password: formData.password,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary px-4 py-8 overflow-x-hidden">
      <Card className="w-full max-w-2xl p-6 md:p-8">
        <div className="mb-6 md:mb-8">
          <h1 className="mb-2 text-xl md:text-2xl">Business Information</h1>
          <p className="text-muted-foreground text-sm md:text-base">Tell us about your business</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
          <div className="space-y-2">
            <Label htmlFor="businessName" className="text-sm md:text-base">Business Name *</Label>
            <Input
              id="businessName"
              value={formData.businessName}
              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
              placeholder="Acme Corp Ltd"
              className="text-sm md:text-base"
            />
            {errors.businessName && <p className="text-xs md:text-sm text-destructive">{errors.businessName}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="businessEmail" className="text-sm md:text-base">Business Email *</Label>
            <Input
              id="businessEmail"
              type="email"
              value={formData.businessEmail}
              onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
              placeholder="contact@acmecorp.com"
              className="text-sm md:text-base"
            />
            {errors.businessEmail && <p className="text-xs md:text-sm text-destructive">{errors.businessEmail}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm md:text-base">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+234 800 123 4567"
              className="text-sm md:text-base"
            />
            {errors.phone && <p className="text-xs md:text-sm text-destructive">{errors.phone}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="businessType" className="text-sm md:text-base">Business Type *</Label>
            <Select
              value={formData.businessType}
              onValueChange={(value) => setFormData({ ...formData, businessType: value })}
            >
              <SelectTrigger className="text-sm md:text-base">
                <SelectValue placeholder="Select business type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sole-proprietor">Sole Proprietor</SelectItem>
                <SelectItem value="registered-business">Registered Business</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            {errors.businessType && <p className="text-xs md:text-sm text-destructive">{errors.businessType}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm md:text-base">Password *</Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
              className="text-sm md:text-base"
            />
            {errors.password && <p className="text-xs md:text-sm text-destructive">{errors.password}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-sm md:text-base">Confirm Password *</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              placeholder="••••••••"
              className="text-sm md:text-base"
            />
            {errors.confirmPassword && <p className="text-xs md:text-sm text-destructive">{errors.confirmPassword}</p>}
          </div>

          <Button type="submit" className="w-full h-11 md:h-12 text-sm md:text-base">
            Next <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
          </Button>
        </form>
      </Card>
    </div>
  );
}
