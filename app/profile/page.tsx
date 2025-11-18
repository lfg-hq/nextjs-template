'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [amount, setAmount] = useState('1000')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [status, router])

  const handlePayment = async () => {
    setLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount: parseInt(amount) }),
      })

      if (response.ok) {
        setMessage('Payment intent created! (In production, this would redirect to Stripe Checkout)')
      } else {
        setMessage('Failed to create payment')
      }
    } catch (error) {
      setMessage('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">NextJS Starter</h1>
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="text-red-600 hover:text-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8 mb-6">
            <h2 className="text-3xl font-bold mb-4">Profile</h2>
            <div className="space-y-2">
              <p className="text-gray-600">
                <span className="font-semibold">Name:</span> {session.user?.name || 'Not provided'}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">Email:</span> {session.user?.email}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <h3 className="text-2xl font-bold mb-4">Make a Payment</h3>
            <p className="text-gray-600 mb-6">
              Test the Stripe integration (requires valid Stripe keys in .env)
            </p>

            {message && (
              <div className={`p-3 rounded-lg mb-4 ${
                message.includes('Failed') || message.includes('wrong') 
                  ? 'bg-red-50 text-red-600' 
                  : 'bg-green-50 text-green-600'
              }`}>
                {message}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                  Amount (cents)
                </label>
                <input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="1000"
                />
                <p className="text-sm text-gray-500 mt-1">
                  ${(parseInt(amount) / 100).toFixed(2)} USD
                </p>
              </div>

              <button
                onClick={handlePayment}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-300"
              >
                {loading ? 'Processing...' : 'Create Payment Intent'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
