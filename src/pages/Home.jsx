import { useEffect, useState } from 'react'
import { api, getToken } from '../services/api'

export default function Home() {
  const [activeCount, setActiveCount] = useState(null)
  const [error, setError] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    let mounted = true
    
    // Check if user is logged in
    const token = getToken()
    setIsLoggedIn(!!token)
    
    // Only fetch if logged in
    if (token) {
      const fetchOfficers = async () => {
        try {
          const list = await api.getActiveOfficers()
          if (mounted) {
            setActiveCount(Array.isArray(list) ? list.length : 0)
          }
        } catch (err) {
          console.error('Failed to fetch officers:', err.message)
          if (mounted) setError('Gagal memuat info keamanan.')
        }
      }
      
      fetchOfficers()
    }
    
    return () => { mounted = false }
  }, [])

  return (
    <div className="min-h-screen bg-siskam-green flex flex-col items-center justify-center text-white text-center p-6">
        <div className="max-w-2xl">
          <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">SiskamLinked</h1>
          <p className="text-lg md:text-xl mb-6 text-white/80 max-w-md mx-auto">
            Public Portal - Sistem Keamanan Lingkungan Terpadu
          </p>
          <p className="text-sm mb-10 text-white/60 max-w-md mx-auto">
            Lapor kejadian dan pantau keamanan lingkungan secara real-time
          </p>

          {/* Real-time Info Banner */}
          <div className="mb-8">
            {error ? (
              <div className="inline-flex items-center gap-2 bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/30 text-yellow-100 px-5 py-3 rounded-xl">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span className="text-sm font-medium">{error}</span>
              </div>
            ) : !isLoggedIn ? (
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 px-6 py-3 rounded-xl">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-base">
                  Login untuk melihat banyaknya petugas yang berpatroli
                </p>
              </div>
            ) : (
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 px-6 py-3 rounded-xl">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-xs font-semibold text-green-300">Real-time</span>
                </span>
                <p className="text-base">
                  <span className="font-bold">{activeCount ?? '...'}</span> Petugas sedang berpatroli menjaga lingkungan Anda
                </p>
              </div>
            )}
          </div>

          {/* CTA Button with Red Background */}
          <div className="bg-red-600/20 border border-red-400/30 backdrop-blur-sm rounded-2xl p-8 mt-10">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex-1 text-left sm:text-center">
                <p className="text-lg font-semibold text-white mb-2">Ada kejadian mencurigakan?</p>
                <p className="text-sm text-white/80">Laporkan sekarang dan bantu jaga keamanan lingkungan Anda</p>
              </div>
              <a 
                href="/report" 
                className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3.5 rounded-xl font-bold text-lg shadow-lg transition transform hover:scale-105 flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Lapor Kejadian
              </a>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-6 text-white/50 text-sm">
          Incident Service - Public Portal
        </div>
      </div>
  )
}
