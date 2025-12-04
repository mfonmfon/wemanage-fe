import { useState } from 'react';
import { Button } from '../../ui/button';
import { Card } from '../../ui/card';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Upload, FileText, CheckCircle, X } from 'lucide-react';

interface CACUploadProps {
  businessName: string;
  onNext: (cacNumber: string, cacFile: File | null) => void;
  onSkip: () => void;
}

export function CACUpload({ businessName, onNext, onSkip }: CACUploadProps) {
  const [cacNumber, setCacNumber] = useState('');
  const [cacFile, setCacFile] = useState<File | null>(null);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        setError('Please upload a PDF or image file');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      setCacFile(file);
      setError('');
    }
  };

  const handleSubmit = () => {
    if (!cacNumber) {
      setError('CAC number is required');
      return;
    }
    if (!cacFile) {
      setError('CAC certificate upload is required');
      return;
    }
    onNext(cacNumber, cacFile);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary px-4 py-8 overflow-x-hidden">
      <Card className="w-full max-w-2xl p-6 md:p-8">
        <div className="mb-6 md:mb-8">
          <h1 className="mb-2 text-xl md:text-2xl">CAC Registration</h1>
          <p className="text-muted-foreground text-sm md:text-base">Upload your Corporate Affairs Commission (CAC) certificate</p>
        </div>

        <div className="space-y-4 md:space-y-6">
          <div className="p-3 md:p-4 bg-muted rounded-lg">
            <p className="text-xs md:text-sm">
              <span className="font-medium">Business Name:</span> {businessName}
            </p>
            <p className="text-xs md:text-sm text-muted-foreground mt-2">
              Your CAC certificate must match this business name
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cacNumber" className="text-sm md:text-base">CAC Registration Number *</Label>
            <Input
              id="cacNumber"
              value={cacNumber}
              onChange={(e) => {
                setCacNumber(e.target.value);
                setError('');
              }}
              placeholder="RC123456"
              className="text-sm md:text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cacFile" className="text-sm md:text-base">Upload CAC Certificate *</Label>
            <div className="border-2 border-dashed rounded-lg p-4 md:p-8 text-center">
              {cacFile ? (
                <div className="flex items-center gap-3 md:gap-4">
                  <FileText className="h-6 w-6 md:h-8 md:w-8 text-primary shrink-0" />
                  <div className="flex-1 text-left min-w-0">
                    <p className="font-medium text-sm md:text-base truncate">{cacFile.name}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      {(cacFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setCacFile(null)}
                    className="shrink-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div>
                  <Upload className="h-8 w-8 md:h-12 md:w-12 text-muted-foreground mx-auto mb-3 md:mb-4" />
                  <p className="mb-2 text-sm md:text-base">Click to upload or drag and drop</p>
                  <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4">
                    PDF, JPG, or PNG (max 5MB)
                  </p>
                  <Input
                    id="cacFile"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Button
                    variant="outline"
                    onClick={() => document.getElementById('cacFile')?.click()}
                    className="text-sm md:text-base"
                  >
                    Select File
                  </Button>
                </div>
              )}
            </div>
          </div>

          {error && (
            <p className="text-xs md:text-sm text-destructive">{error}</p>
          )}

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Button variant="outline" onClick={onSkip} className="flex-1 h-10 md:h-11 text-sm md:text-base">
              Skip for Now
            </Button>
            <Button onClick={handleSubmit} className="flex-1 h-10 md:h-11 text-sm md:text-base">
              Next
            </Button>
          </div>

          <p className="text-xs md:text-sm text-muted-foreground text-center">
            Note: Registered businesses may receive higher loan amounts with CAC verification
          </p>
        </div>
      </Card>
    </div>
  );
}
