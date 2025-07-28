"use client";

import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, LogIn } from "lucide-react";
import Link from "next/link";

/* ── Main Login Content ─────────────────────────────────── */
function LoginContent() {
  const searchParams = useSearchParams();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const error = searchParams.get("error");
    const errorCode = searchParams.get("code");

    if (error) {
      let message = "Login failed. Please try again.";

      switch (error) {
        case "AccessDenied":
          message =
            "Access denied. Your account is not authorized to access this application.";
          break;
        case "Configuration":
          message =
            "Authentication configuration error. Please contact support.";
          break;
        case "Verification":
          message = "Email verification failed. Please try again.";
          break;
        case "OAuthSignin":
          message = "Error occurred during sign-in. Please try again.";
          break;
        case "OAuthCallback":
          message = "OAuth callback error. Please try again.";
          break;
        case "OAuthCreateAccount":
          message = "Error creating account. Please contact support.";
          break;
        case "EmailCreateAccount":
          message = "Error creating account with email. Please try again.";
          break;
        case "Callback":
          message = "Authentication callback error. Please try again.";
          break;
        case "OAuthAccountNotLinked":
          message = "Account not linked. Please use the same sign-in method.";
          break;
        case "EmailSignin":
          message = "Error sending email. Please try again.";
          break;
        case "CredentialsSignin":
          message = "Invalid credentials. Please check your information.";
          break;
        case "SessionRequired":
          message = "Session required. Please sign in to continue.";
          break;
        default:
          message = `Authentication error: ${error}`;
      }

      setErrorMessage(message);
      const timer = setTimeout(() => setErrorMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="relative z-10 p-6">
        <nav className="flex items-center max-w-7xl mx-auto">
          <Link
            href="/"
            className="flex items-center gap-2 text-white hover:text-purple-300 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <AnimatePresence>
            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-center backdrop-blur-sm"
              >
                <div className="font-medium mb-1">Authentication Error</div>
                <div className="text-sm">{errorMessage}</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Login Card */}
          <div className="p-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <LogIn className="w-8 h-8 text-white" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-white mb-2"
              >
                Welcome Back
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-slate-300"
              >
                Sign in to continue to your account
              </motion.p>
            </div>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={() => signIn("google", { callbackUrl: "/" })}
              className="w-full group px-6 py-4 bg-white text-slate-900 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </motion.button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 text-center text-sm text-slate-400"
            >
              By signing in, you agree to our terms of service and privacy
              policy.
            </motion.div>
          </div>
        </motion.div>
      </main>

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
      </div>
    </div>
  );
}

/* ── Suspense Wrapper ───────────────────────────────────── */
export default function Login() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
