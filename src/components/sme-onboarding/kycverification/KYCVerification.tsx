import { useEffect, useRef, useState } from "react";
import { Card } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Camera, CheckCircle2, Loader2, Upload, FileText, X } from "lucide-react";
import { toast } from "sonner";

interface KYCVerificationProps {
  onComplete: () => void;
}

export function KYCVerification({ onComplete }: KYCVerificationProps) {
  const [idType, setIdType] = useState('');
  const [idFile, setIdFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleIdFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      setError('Please upload a PDF or image file for ID');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setIdFile(file);
    setError('');
  };

  // 🎥 Start Camera
  const startCamera = async () => {
    if (!idType || !idFile) {
      setError('Please select ID type and upload your ID first');
      toast.error('Please complete ID verification first');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraOn(true);
      toast.success('Camera enabled successfully!');
    } catch (err) {
      console.error("Camera access denied:", err);
      toast.error("Please allow camera access to proceed.");
    }
  };

  // 🧠 Simulate Verification
  const handleVerify = () => {
    setVerifying(true);
    toast.info('🔍 Scanning your face...');

    setTimeout(() => {
      toast.success('✓ Face detected!');
      
      setTimeout(() => {
        setVerifying(false);
        setVerified(true);
        stopCamera();
        
        toast.success('✅ Identity verified successfully!');
        
        // Redirect to dashboard after showing success
        setTimeout(() => onComplete(), 2000);
      }, 2000);
    }, 2000);
  };

  // 🧹 Stop Camera after verification
  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  // 🧽 Cleanup on unmount
  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 md:py-12 bg-secondary overflow-x-hidden">
      <Card className="w-full max-w-2xl p-6 md:p-8 space-y-6">
        <div className="text-center space-y-2 md:space-y-4">
          <div
            className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mx-auto transition-colors ${
              verified ? "bg-green-50" : "bg-primary/10"
            }`}
          >
            {verified ? (
              <CheckCircle2 className="w-8 h-8 md:w-10 md:h-10 text-green-600" strokeWidth={2} />
            ) : (
              <Camera className="w-8 h-8 md:w-10 md:h-10 text-primary" strokeWidth={2} />
            )}
          </div>
          <div>
            <h2 className="text-xl md:text-2xl lg:text-3xl mb-2">
              {verified ? "Verification Complete!" : "KYC / Identity Verification"}
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              {verified
                ? "Your identity has been successfully verified"
                : "Verify your identity to complete onboarding"}
            </p>
          </div>
        </div>

        {!verified && (
          <>
            {/* ID Type Selection */}
            <div className="space-y-2">
              <Label htmlFor="idType" className="text-sm md:text-base">ID Type *</Label>
              <Select value={idType} onValueChange={setIdType}>
                <SelectTrigger className="text-sm md:text-base">
                  <SelectValue placeholder="Select ID type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nin">National Identity Number (NIN)</SelectItem>
                  <SelectItem value="voters">Voter's Card</SelectItem>
                  <SelectItem value="drivers">Driver's License</SelectItem>
                  <SelectItem value="passport">International Passport</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* ID Document Upload */}
            <div className="space-y-2">
              <Label htmlFor="idFile" className="text-sm md:text-base">Upload ID Document *</Label>
              <div className="border-2 border-dashed rounded-lg p-4 md:p-6 text-center">
                {idFile ? (
                  <div className="flex items-center gap-3 justify-center">
                    <FileText className="h-6 w-6 md:h-8 md:w-8 text-primary" />
                    <p className="font-medium text-sm md:text-base truncate max-w-[200px]">{idFile.name}</p>
                    <Button variant="ghost" size="icon" onClick={() => setIdFile(null)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <>
                    <Upload className="h-8 w-8 md:h-10 md:w-10 text-muted-foreground mx-auto mb-3" />
                    <Input 
                      id="idFile" 
                      type="file" 
                      accept=".pdf,.jpg,.jpeg,.png" 
                      onChange={handleIdFileChange} 
                      className="hidden" 
                    />
                    <Button 
                      variant="outline" 
                      onClick={() => document.getElementById('idFile')?.click()}
                      className="text-sm md:text-base"
                    >
                      Select File
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Face Verification */}
            <div className="space-y-2">
              <Label className="text-sm md:text-base">Capture Selfie *</Label>
              <div className="aspect-square rounded-2xl overflow-hidden bg-black relative">
                {/* Live Camera Feed */}
                <video 
                  ref={videoRef} 
                  className="w-full h-full object-cover" 
                  autoPlay 
                  playsInline 
                  muted 
                />
                
                {/* Camera Off State */}
                {!cameraOn && (
                  <div className="absolute inset-0 flex items-center justify-center bg-muted">
                    <div className="text-center">
                      <Camera className="h-12 w-12 md:h-16 md:h-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-sm text-muted-foreground">Camera is off</p>
                    </div>
                  </div>
                )}
                
                {/* Overlay scanning animation */}
                {verifying && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <div className="text-center">
                      <Loader2 className="w-12 h-12 md:w-16 md:h-16 text-white animate-spin mb-2" />
                      <p className="text-white font-medium text-sm md:text-base">Scanning face...</p>
                    </div>
                  </div>
                )}

                {/* Subtle scanning line */}
                {verifying && (
                  <div 
                    className="absolute left-0 w-full h-1 bg-primary animate-scan"
                    style={{
                      animation: 'scan 1.5s linear infinite alternate'
                    }}
                  />
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-3">
              {!cameraOn ? (
                <Button
                  onClick={startCamera}
                  className="w-full h-11 md:h-12 text-sm md:text-base rounded-full"
                >
                  <Camera className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                  Enable Camera
                </Button>
              ) : (
                <Button
                  onClick={handleVerify}
                  disabled={verifying}
                  className="w-full h-11 md:h-12 text-sm md:text-base rounded-full"
                >
                  {verifying ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Start Verification"
                  )}
                </Button>
              )}
            </div>

            {error && <p className="text-xs md:text-sm text-destructive text-center">{error}</p>}

            <div className="pt-4 border-t">
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                Your facial data is never stored. It's only used temporarily for verification and then deleted securely.
              </p>
            </div>
          </>
        )}

        {/* Success State */}
        {verified && (
          <div className="text-center space-y-4 py-6">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-center gap-2 text-green-600">
                <CheckCircle2 className="h-5 w-5" />
                <p className="font-medium">Identity confirmed</p>
              </div>
              <div className="flex items-center justify-center gap-2 text-green-600">
                <CheckCircle2 className="h-5 w-5" />
                <p className="font-medium">Face matched successfully</p>
              </div>
              <div className="flex items-center justify-center gap-2 text-green-600">
                <CheckCircle2 className="h-5 w-5" />
                <p className="font-medium">Account ready</p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t">
              <Loader2 className="h-6 w-6 animate-spin text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Redirecting to dashboard...</p>
            </div>
          </div>
        )}
      </Card>

      {/* Animation Styles */}
      <style>{`
        @keyframes scan {
          0% {
            top: 0;
          }
          100% {
            top: 100%;
          }
        }
        .animate-scan {
          animation: scan 1.5s linear infinite alternate;
        }
      `}</style>
    </div>
  );
}
