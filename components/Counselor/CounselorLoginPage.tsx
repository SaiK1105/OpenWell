import React, { useState } from "react";
import { OpenWellIcon as SIHIcon, SpinnerIcon, EyeIcon, EyeSlashIcon } from "../icons/Icons";

interface CounselorLoginPageProps {
  onLogin: (email: string, password: string) => Promise<string | void>;
}

const CounselorLoginPage: React.FC<CounselorLoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || !email || !password) return;
    setError(null);
    setIsLoading(true);
    const loginError = await onLogin(email, password);
    if (loginError) {
      setError(loginError);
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
          <h2 className="text-2xl font-semibold text-slate-700">Counselor Portal</h2>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 text-lg border border-slate-300 rounded-lg shadow-sm"
              placeholder="Enter Your Email"
            />
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 text-lg border border-slate-300 rounded-lg shadow-sm"
                placeholder="Enter Your Password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500"
              >
                {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
              </button>
            </div>
          </div>

          {error && <p className="text-sm text-center text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-4 text-lg font-medium rounded-lg text-white bg-sky-600 hover:bg-sky-700 disabled:bg-slate-400"
          >
            {isLoading ? <SpinnerIcon className="animate-spin h-5 w-5" /> : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CounselorLoginPage;