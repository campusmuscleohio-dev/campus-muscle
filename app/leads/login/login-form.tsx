'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { theme } from '@/lib/theme'
import { cn } from '@/lib/utils'
import { Lock, AlertCircle } from 'lucide-react'
import { login } from '@/lib/auth-utils'

export default function LoginForm() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const result = await login(password)
      // If we reach here, login failed (successful login redirects)
      if (result && !result.success) {
        setError(result.error || 'Invalid password')
      } else {
        setError('Invalid password')
      }
      setIsLoading(false)
    } catch (err) {
      // Next.js redirect throws a NEXT_REDIRECT error - don't catch it
      // Only catch if it's NOT a redirect
      if (err && typeof err === 'object' && 'digest' in err && String(err.digest).startsWith('NEXT_REDIRECT')) {
        // This is a redirect, let it propagate
        throw err
      }
      // Other errors are actual failures
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Invalid password')
      }
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF6EE] via-[#FFFBF4] to-[#F2E4DE] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-[#FFFBF4] rounded-lg shadow-xl p-8 border border-[#F2E4DE]">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D91D18]/10 mb-4">
              <Lock className="w-8 h-8 text-[#D91D18]" />
            </div>
            <h1 className={cn("text-3xl font-bold mb-2", theme.gradients.text.heading)}>
              Leads Dashboard
            </h1>
            <p className="text-[#9F4C49]">Enter password to access</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-800">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#000E0D] mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:border-transparent bg-[#FFF6EE]"
                placeholder="Enter password"
                autoFocus
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className={cn("w-full", theme.effects.button.primary)}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-sm text-[#9F4C49]">
            Campus Muscle • Authorized Access Only
          </p>
        </div>
      </div>
    </div>
  )
}
