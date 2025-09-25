import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-300 opacity-10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative container mx-auto px-6 py-32 text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
            Welcome to <span className="text-yellow-300 animate-pulse">Comsci</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-100 leading-relaxed">
            Your ultimate destination for cutting-edge technology insights, programming tutorials, and innovation stories
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              href="/posts" 
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-5 px-10 rounded-2xl text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-yellow-400/25"
            >
              🚀 Explore Articles
            </Link>
            <Link 
              href="/about" 
              className="border-2 border-white hover:bg-white hover:text-purple-600 font-bold py-5 px-10 rounded-2xl text-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
            >
              📖 Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-800 mb-6">
              Why Choose <span className="text-indigo-600">Comsci</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the future of computer science through our comprehensive platform designed for modern developers and tech enthusiasts
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="card text-center group hover:transform hover:-translate-y-2">
              <div className="gradient-primary w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-all duration-300 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">⚡ Innovation First</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Stay ahead with the latest tech trends, AI breakthroughs, and revolutionary programming paradigms that shape tomorrow.
              </p>
            </div>
            
            <div className="card text-center group hover:transform hover:-translate-y-2">
              <div className="gradient-secondary w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-all duration-300 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">📚 Expert Learning</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Master complex concepts through interactive tutorials, real-world projects, and guidance from industry veterans.
              </p>
            </div>
            
            <div className="card text-center group hover:transform hover:-translate-y-2">
              <div className="gradient-accent w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-all duration-300 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">🌟 Global Community</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Connect with passionate developers, share knowledge, and collaborate on exciting projects across the globe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 gradient-primary text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-yellow-300 opacity-10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-300 opacity-10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Growing Impact</h2>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              Join thousands of developers who trust Comsci for their learning journey
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold text-yellow-300 mb-4 group-hover:scale-110 transition-transform duration-300">1K+</div>
              <div className="text-lg text-gray-200 font-medium">📝 Premium Articles</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold text-blue-300 mb-4 group-hover:scale-110 transition-transform duration-300">25K+</div>
              <div className="text-lg text-gray-200 font-medium">👥 Active Learners</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold text-green-300 mb-4 group-hover:scale-110 transition-transform duration-300">100+</div>
              <div className="text-lg text-gray-200 font-medium">🎯 Tech Topics</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold text-pink-300 mb-4 group-hover:scale-110 transition-transform duration-300">24/7</div>
              <div className="text-lg text-gray-200 font-medium">💬 Expert Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-pink-50"></div>
        <div className="relative container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-8">
              Ready to <span className="text-transparent bg-clip-text gradient-primary">Transform</span> Your Skills?
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Join our community of passionate developers and start your journey towards mastering computer science technologies that will define the future.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                href="/posts" 
                className="inline-block gradient-primary text-white font-bold py-5 px-10 rounded-2xl text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-indigo-500/25"
              >
                🚀 Start Learning Now
              </Link>
              <Link 
                href="/about" 
                className="inline-block border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white font-bold py-5 px-10 rounded-2xl text-xl transition-all duration-300 transform hover:scale-105"
              >
                💡 Discover More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
