import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">NextJS Starter</h1>
          <div className="space-x-4">
            <Link href="/login" className="text-gray-600 hover:text-blue-600">
              Login
            </Link>
            <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to Your Next.js Starter
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            A complete starter template with authentication, payments, and more.
            Built with Next.js, Prisma, SQLite, and Stripe.
          </p>
          <div className="flex justify-center gap-4">
            <Link 
              href="/register" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
            <Link 
              href="/profile" 
              className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-50 transition"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-3xl mb-4">🔐</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-600">Authentication</h3>
            <p className="text-gray-600">Secure user authentication with NextAuth and encrypted passwords.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-3xl mb-4">💳</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-700">Stripe Payments</h3>
            <p className="text-gray-600">Integrated payment processing with Stripe for seamless transactions.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-3xl mb-4">🗄️</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-700">Database Ready</h3>
            <p className="text-gray-600">SQLite with Prisma ORM for easy database management.</p>
          </div>
        </div>
      </main>
    </div>
  )
}
