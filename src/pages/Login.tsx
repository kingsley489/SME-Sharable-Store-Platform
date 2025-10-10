import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

function Login() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [errors, setErrors] = useState({
    phoneNumber: '',
    otp: ''
  });
  const [isOtpSent, setIsOtpSent] = useState(false);
  const navigate = useNavigate();

  const validatePhoneNumber = () => {
    if (!phoneNumber.trim()) {
      setErrors({ ...errors, phoneNumber: 'Phone number is required' });
      return false;
    }
    
    // Basic phone validation (adjust pattern as needed)
    const phonePattern = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (!phonePattern.test(phoneNumber)) {
      setErrors({ ...errors, phoneNumber: 'Please enter a valid phone number' });
      return false;
    }
    
    return true;
  };

  const validateOtp = () => {
    if (!otp.trim()) {
      setErrors({ ...errors, otp: 'Verification code is required' });
      return false;
    }
    
    if (otp.length !== 6) {
      setErrors({ ...errors, otp: 'Code must be 6 digits' });
      return false;
    }
    
    if (!/^\d+$/.test(otp)) {
      setErrors({ ...errors, otp: 'Code must contain only numbers' });
      return false;
    }
    
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isOtpSent) {
      // Validate and send OTP
      if (validatePhoneNumber()) {
        setIsOtpSent(true);
        setErrors({ phoneNumber: '', otp: '' });
        // In real app: call API to send OTP
      }
    } else {
      // Validate OTP and login
      if (validateOtp()) {
        navigate('/create-store');
      }
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md space-y-8 bg-white p-8 md:p-10 rounded-xl shadow-lg border border-border-light">
        <div>
          <h1 className="text-center text-3xl font-bold tracking-tight text-foreground-light">
            Welcome to StoreFront
          </h1>
          <p className="mt-2 text-center text-sm text-subtle-light">
            {isOtpSent ? 'Enter the code sent to your phone' : 'Sign up or log in with your phone number'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-foreground-light" htmlFor="phone-number">
                Phone number <span className="text-red-500">*</span>
              </label>
              <div className="mt-1 relative">
                <input
                  autoComplete="tel"
                  className={`w-full px-4 py-3 bg-background-light border ${
                    errors.phoneNumber ? 'border-red-500' : 'border-border-light'
                  } rounded-lg placeholder-subtle-light focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors`}
                  id="phone-number"
                  name="phone-number"
                  placeholder="+1 (555) 123-4567"
                  required
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => {
                    setPhoneNumber(e.target.value);
                    setErrors({ ...errors, phoneNumber: '' });
                  }}
                  disabled={isOtpSent}
                />
              </div>
              {errors.phoneNumber && <p className="mt-1 text-sm text-red-500">{errors.phoneNumber}</p>}
            </div>

            {/* OTP Field - only show after phone is validated */}
            {isOtpSent && (
              <div>
                <label className="block text-sm font-medium text-foreground-light" htmlFor="otp">
                  Verification Code (OTP) <span className="text-red-500">*</span>
                </label>
                <div className="mt-1">
                  <input
                    autoComplete="one-time-code"
                    className={`w-full px-4 py-3 bg-background-light border ${
                      errors.otp ? 'border-red-500' : 'border-border-light'
                    } rounded-lg placeholder-subtle-light focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors`}
                    id="otp"
                    inputMode="numeric"
                    name="otp"
                    maxLength={6}
                    placeholder="Enter 6-digit code"
                    type="text"
                    value={otp}
                    onChange={(e) => {
                      setOtp(e.target.value);
                      setErrors({ ...errors, otp: '' });
                    }}
                  />
                </div>
                {errors.otp && <p className="mt-1 text-sm text-red-500">{errors.otp}</p>}
                <button
                  type="button"
                  onClick={() => {
                    setIsOtpSent(false);
                    setOtp('');
                    setErrors({ phoneNumber: '', otp: '' });
                  }}
                  className="mt-2 text-sm text-primary hover:underline"
                >
                  Change phone number
                </button>
              </div>
            )}
          </div>

          <div>
            <button
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-semibold text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all"
              type="submit"
            >
              {isOtpSent ? 'Verify & Continue' : 'Send verification code'}
            </button>
          </div>
        </form>

        <p className="text-xs text-center text-subtle-light">
          By continuing, you agree to our{' '}
          <a className="font-medium text-primary hover:underline" href="#">
            Terms of Service
          </a>{' '}
          and{' '}
          <a className="font-medium text-primary hover:underline" href="#">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </AuthLayout>
  );
}

export default Login;