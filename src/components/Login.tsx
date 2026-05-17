import React, { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { useFirebase } from "./FirebaseProvider";

export const Login: React.FC = () => {
  const { loginWithGoogle } = useFirebase();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    await loginWithGoogle();
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#070713] text-white p-4" style={{ backgroundImage: "radial-gradient(circle at top left, rgba(255,55,95,0.22), transparent 34%)" }}>
      <div className="max-w-md w-full space-y-8 text-center bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-xl">
        <div className="flex justify-center">
          <div className="h-20 w-20 bg-white rounded-3xl flex items-center justify-center text-black">
            <Sparkles size={40} />
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-white">AI Health OS</h2>
          <p className="mt-2 text-white/70 font-medium">Your personal execution-first health assistant.</p>
        </div>
        <div className="space-y-4">
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white text-black font-bold py-4 rounded-2xl hover:bg-white/90 transition-all disabled:opacity-50 shadow-lg shadow-white/10"
          >
            {loading ? <Loader2 className="animate-spin" /> : <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/layout/google.svg" alt="Google" className="h-6 w-6" />}
            {loading ? "Initializing Node..." : "Continue with Google"}
          </button>
          <p className="text-xs text-white/50 px-8 leading-5 font-medium">
            By continuing, you agree to our terms of service and privacy policy. 128-bit encryption secures your data.
          </p>
        </div>
      </div>
    </div>
  );
};
