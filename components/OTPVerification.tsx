import React, { useState } from "react";
import { SIHIcon, SpinnerIcon } from "./icons/Icons";

interface OTPVerificationProps {
  onVerify: (otp: string) => Promise<string | void>;
  onBack: () => void;
  authMessage: string | null;
  contactInfo: string;
}

const OTPVerification: React.FC<OTPVerificationProps> = ({
  onVerify,
  onBack,
  authMessage,
  contactInfo,
}) => {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || otp.length !== 6) {
      setError("Please enter a 6-digit OTP.");
      return;
    }
    setError(null);
    setIsLoading(true);

    const verificationError = await onVerify(otp);
    if (verificationError) {
      setError(verificationError);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-xl shadow-lg animate-fade-in">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <SIHIcon className="h-12 w-12 mr-2 text-sky-600" />
            <h1 className="text-4xl font-bold text-slate-800">
              Open<span className="text-sky-600">WELL</span>
            </h1>
          </div>
          <h2 className="text-2xl font-bold text-slate-800">
            Verify Your Account
          </h2>
          <p className="text-slate-600 mt-2">
            Enter the 6-digit code sent to <strong>{contactInfo}</strong>.
          </p>
          <p className="text-sm text-slate-500 mt-2">
            In development mode, check the browser console for the OTP code.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <input
            id="otp"
            name="otp"
            type="text"
            maxLength={6}
            value={otp}
            onChange={(e) => {
              setError(null);
              setOtp(e.target.value.replace(/[^0-9]/g, ""));
            }}
            className="w-full px-4 py-3 text-center text-2xl tracking-[.5em] border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
            placeholder="------"
            required
          />

          {error && <p className="text-sm text-center text-red-600">{error}</p>}
          {authMessage && !error && (
            <p className="text-sm text-center text-green-600">{authMessage}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-4 border border-transparent text-lg font-medium rounded-lg text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:bg-slate-400"
          >
            {isLoading ? (
              <>
                <SpinnerIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                Verifying...
              </>
            ) : (
              "Verify & Create Account"
            )}
          </button>
        </form>
        <p className="text-center text-sm text-slate-600">
          Entered the wrong details?{" "}
          <button
            onClick={onBack}
            className="font-medium text-sky-600 hover:text-sky-500"
          >
            Go Back
          </button>
        </p>
      </div>
    </div>
  );
};

export default OTPVerification;
