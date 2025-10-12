import React, { useState, useEffect } from "react";
import { SIHIcon, SpinnerIcon, EyeIcon, EyeSlashIcon } from "./icons/Icons";
import { AuthFlowState } from "../types";

// The component now accepts an `onCounselorLogin` prop
interface LoginPageProps {
  onLogin: (userId: string, password: string) => Promise<string | void>;
  onCreateAccount: (phone: string) => Promise<string | void>;
  onCounselorLogin: (email: string, password: string) => Promise<string | void>;
  authFlowState: AuthFlowState;
  setAuthFlowState: (screen: "login" | "create" | "counselor-login") => void;
  authMessage: string | null;
  setAuthMessage: (message: string | null) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({
  onLogin,
  onCreateAccount,
  onCounselorLogin,
  authFlowState,
  setAuthFlowState,
  authMessage,
  setAuthMessage,
}) => {
  const isCreateMode = authFlowState === "create";
  const isCounselorMode = authFlowState === "counselor-login";

  const [userId, setUserId] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(""); // For counselor login
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    // Reset all fields when the view changes
    setError(null);
    setUserId("");
    setPhone("");
    setEmail("");
    setPassword("");
    setShowPassword(false);
    setAuthMessage(null);
  }, [authFlowState, setAuthMessage]);

  const handleInputChange =
    (setter: React.Dispatch<React.SetStateAction<string>>) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setError(null);
      setAuthMessage(null);
      setter(e.target.value);
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setError(null);
    setAuthMessage(null);
    setIsLoading(true);

    try {
      let authError: string | void;
      if (isCounselorMode) {
        if (!email || !password) throw new Error("Please enter your email and password.");
        authError = await onCounselorLogin(email, password);
      } else if (isCreateMode) {
        if (!phone) throw new Error("Please provide a mobile number to create an account.");
        authError = await onCreateAccount(phone);
      } else { // Student Login
        if (!userId || !password) throw new Error("Please enter your User ID and password.");
        authError = await onLogin(userId, password);
      }
      if (authError) setError(authError);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const renderFormFields = () => {
    if (isCounselorMode) {
      return ( // Counselor Login Form
        <>
          <input
            id="counselor-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={handleInputChange(setEmail)}
            className="w-full px-4 py-3 text-lg border border-slate-300 rounded-lg shadow-sm"
            placeholder="Enter Your Email"
          />
          <div className="relative">
            <input
              id="counselor-password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={handleInputChange(setPassword)}
              className="w-full px-4 py-3 text-lg border border-slate-300 rounded-lg shadow-sm"
              placeholder="Enter Your Password"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500">
              {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
            </button>
          </div>
        </>
      );
    }
    if (isCreateMode) {
      return ( // Student Create Account Form
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          value={phone}
          onChange={handleInputChange(setPhone)}
          className="w-full px-4 py-3 text-lg border border-slate-300 rounded-lg shadow-sm"
          placeholder="Enter Mobile Number (e.g., +1234567890)"
        />
      );
    }
    return ( // Student Login Form
      <>
        <input
          id="userId"
          name="userId"
          type="text"
          required
          value={userId}
          onChange={handleInputChange(setUserId)}
          className="w-full px-4 py-3 text-lg border border-slate-300 rounded-lg shadow-sm"
          placeholder="Enter Your Unique User ID"
        />
        <div className="relative">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            value={password}
            onChange={handleInputChange(setPassword)}
            className="w-full px-4 py-3 text-lg border border-slate-300 rounded-lg shadow-sm"
            placeholder="Enter Your Password"
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500">
            {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
          </button>
        </div>
      </>
    );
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
          <p className="text-slate-600 font-semibold text-lg">
            {isCounselorMode ? "Counselor Portal" : "Student Portal"}
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">{renderFormFields()}</div>
          {error && <p className="text-sm text-center text-red-600 animate-fade-in">{error}</p>}
          {authMessage && <p className="text-sm text-center text-green-600 animate-fade-in">{authMessage}</p>}
          <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 text-lg font-medium rounded-lg text-white bg-sky-600 hover:bg-sky-700 disabled:bg-slate-400">
            {isLoading ? <SpinnerIcon className="animate-spin h-5 w-5" /> : "Login"}
          </button>
        </form>

        <div className="text-center text-sm text-slate-600">
          {isCounselorMode ? (
            <p>
              Not a counselor?{" "}
              <button onClick={() => setAuthFlowState("login")} className="font-medium text-sky-600 hover:text-sky-500">
                Go to Student Login
              </button>
            </p>
          ) : (
            <>
              <p className="mb-2">
                {isCreateMode ? "Already have an account? " : "Don't have an account? "}
                <button onClick={() => setAuthFlowState(isCreateMode ? "login" : "create")} className="font-medium text-sky-600 hover:text-sky-500">
                  {isCreateMode ? "Sign In" : "Create one"}
                </button>
              </p>
              <p>
                Are you a counselor?{" "}
                <button onClick={() => setAuthFlowState("counselor-login")} className="font-medium text-sky-600 hover:text-sky-500">
                  Login Here
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;