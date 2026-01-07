import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Report from './pages/Report'
import Login from './pages/Login'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/report" element={<Report />} />
        <Route path="*" element={<div className='p-6'>Halaman tidak ditemukan. <Link className='text-blue-600' to='/'>Kembali</Link></div>} />
      </Routes>
    </BrowserRouter>
  )
}
