import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getToken } from '../services/api'
import Navbar from '../components/Navbar'

export default function Report() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ reporter_name: '', location: '', incident_type: 'Theft', description: '' })
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [officers, setOfficers] = useState([])
  const [loadingOfficers, setLoadingOfficers] = useState(true)
  const [nearestOfficer, setNearestOfficer] = useState(null)

  useEffect(() => {
    const token = getToken()
    if (!token) {
      navigate('/login')
      return
    }

    let mounted = true
    setLoadingOfficers(true)
    api.getActiveOfficers()
      .then(list => { 
        if (mounted) {
          setOfficers(Array.isArray(list) ? list : [])
          setLoadingOfficers(false)
        }
      })
      .catch(() => { 
        if (mounted) setLoadingOfficers(false)
      })
    return () => { mounted = false }
  }, [])

  const handleLogout = () => {
    api.logout()
    navigate('/login')
  }

  const findNearestOfficer = (incidentLocation) => {
    if (!officers.length) return null;
    
    const locationLower = incidentLocation.toLowerCase();

    // Try exact match first
    const sameLocation = officers.find(o => 
      o.location?.toLowerCase().includes(locationLower) || 
      locationLower.includes(o.location?.toLowerCase() || '')
    );
    if (sameLocation) return sameLocation;

    // Try partial match
    const locationParts = locationLower.split(/[\s,]+/);
    for (const part of locationParts) {
      if (part.length < 2) continue;
      const match = officers.find(o => o.location?.toLowerCase().includes(part));
      if (match) return match;
    }

    // Return first available officer
    return officers[0];
  };

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setNearestOfficer(null)
    
    try {
      // Find nearest officer before creating incident
      const nearest = findNearestOfficer(form.location);
      
      // Create incident with assigned officer
      const incidentData = {
        ...form,
        assigned_officer_id: nearest?.id || null,
        assigned_officer_name: nearest?.name || null,
        assigned_officer_phone: nearest?.phone_number || null,
      };
      
      await api.createIncident(incidentData);
      
      setNearestOfficer(nearest);
      setMsg('✅ Laporan berhasil dikirim! Petugas telah ditugaskan.')
      setForm({ reporter_name: '', location: '', incident_type: 'Theft', description: '' })
    } catch (err) {
      setMsg('❌ Gagal kirim laporan.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar onLogout={handleLogout} />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Form Laporan - Left Side */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            {/* Header Card */}
            <div className="bg-red-600 px-6 py-4 flex items-center gap-3">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <h1 className="text-xl font-bold text-white">Lapor Kejadian</h1>
                <p className="text-red-100 text-sm mt-1">Laporkan insiden atau kejadian mencurigakan</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 flex-1 flex flex-col">
              {msg && (
                <div className={`p-3 rounded-lg text-sm font-medium ${
                  msg.includes('✅') 
                    ? 'bg-green-50 border border-green-200 text-green-700' 
                    : 'bg-red-50 border border-red-200 text-red-700'
                }`}>
                  {msg}
                </div>
              )}

              {nearestOfficer && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Petugas yang Ditugaskan
                  </h4>
                  <div className="bg-white rounded-lg p-3 space-y-2">
                    <p className="font-semibold text-gray-900 text-lg">{nearestOfficer.name}</p>
                    {nearestOfficer.position && (
                      <p className="text-sm text-gray-600">{nearestOfficer.position}</p>
                    )}
                    {nearestOfficer.location && (
                      <p className="text-sm text-gray-600 flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Lokasi: {nearestOfficer.location}
                      </p>
                    )}
                    {nearestOfficer.phone_number && (
                      <a 
                        href={`tel:${nearestOfficer.phone_number}`}
                        className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition w-full mt-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        Hubungi: {nearestOfficer.phone_number}
                      </a>
                    )}
                  </div>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Anda</label>
                <input 
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-siskam-green focus:border-siskam-green transition" 
                  placeholder="Nama lengkap" 
                  value={form.reporter_name} 
                  onChange={e => setForm({...form, reporter_name: e.target.value})} 
                  required 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
                <input 
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-siskam-green focus:border-siskam-green transition" 
                  placeholder="Misal: Blok A, Jalan Sudirman" 
                  value={form.location} 
                  onChange={e => setForm({...form, location: e.target.value})} 
                  required 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kejadian</label>
                <select 
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-siskam-green focus:border-siskam-green transition"
                  value={form.incident_type} 
                  onChange={e => setForm({...form, incident_type: e.target.value})}
                >
                  <option value="Theft">Pencurian</option>
                  <option value="Fire">Kebakaran</option>
                  <option value="Medical">Medis</option>
                  <option value="Vandalism">Vandalisme</option>
                  <option value="Suspicious">Mencurigakan</option>
                  <option value="Other">Lainnya</option>
                </select>
              </div>
              
              <div className="flex-1 flex flex-col min-h-0">
                <label className="block text-sm font-medium text-gray-700 mb-1">Kronologi Singkat</label>
                <textarea 
                  className="w-full flex-1 min-h-[150px] px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-siskam-green focus:border-siskam-green transition resize-none" 
                  placeholder="Tuliskan detail kejadian secara singkat..." 
                  value={form.description} 
                  onChange={e => setForm({...form, description: e.target.value})}
                ></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 disabled:bg-gray-400 transition flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Mengirim...
                  </>
                ) : 'Kirim Laporan'}
              </button>
            </form>
          </div>

          {/* Officer List Section - Right Side */}
          <div className="space-y-4 h-fit">
            {/* Petugas Aktif Berpatroli Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-fit">
              <div className="bg-green-600 px-4 py-3 flex items-center justify-between">
                <h3 className="font-bold text-white">Petugas Aktif</h3>
                <span className="flex items-center gap-1.5 text-xs bg-white/20 text-white px-2 py-1 rounded-full">
                  <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
                  {officers.length}
                </span>
              </div>
              
              <div className="p-4 max-h-[400px] overflow-y-auto">
              {loadingOfficers ? (
                <div className="text-center py-8 text-gray-500">
                  <svg className="animate-spin h-8 w-8 mx-auto mb-2 text-gray-400" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  <p className="text-sm">Memuat data petugas...</p>
                </div>
              ) : officers.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-8">Tidak ada petugas aktif saat ini.</p>
              ) : (
                <ul className="space-y-3">
                  {officers.map(off => (
                    <li key={off.id} className="p-4 bg-green-50 rounded-lg border border-green-100 hover:bg-green-100 transition">
                      <div className="flex items-start justify-between mb-2">
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-gray-900 text-base truncate">{off.name}</p>
                          {off.position && <p className="text-sm text-gray-600">{off.position}</p>}
                        </div>
                        <svg className="w-5 h-5 text-green-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      {off.location && (
                        <p className="text-sm text-blue-600 mt-2 flex items-center gap-1.5">
                          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {off.location}
                        </p>
                      )}
                      {off.phone_number && (
                        <a 
                          href={`tel:${off.phone_number}`}
                          className="flex items-center gap-2 text-sm text-white bg-green-600 hover:bg-green-700 transition mt-3 px-3 py-2 rounded-lg font-medium"
                        >
                          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          {off.phone_number}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              </div>
            </div>

            {/* Microservices Status Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <h3 className="font-bold text-gray-900 mb-3">Microservices</h3>
              <div className="space-y-3">
                {/* Incident Service Status */}
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-sm font-medium text-gray-900">Incident Service</span>
                  </div>
                  <span className="text-xs text-green-600 font-medium">Active</span>
                </div>
                {/* Patrol Service Status */}
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-sm font-medium text-gray-900">Patrol Service</span>
                  </div>
                  <span className="text-xs text-green-600 font-medium">Active</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-gray-500 text-sm mt-6 lg:col-span-2">
          </p>
          </div>
        </div>
      </div>
    </>
  )
}
