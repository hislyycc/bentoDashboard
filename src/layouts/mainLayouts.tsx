import { Outlet } from 'react-router-dom';
import { AndroidBackHandler } from '../components/AndroidBackHandler';

export function MainLayout() {
  return (
    <div className="min-h-screen bg-[#0F1115] text-white pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] select-none">
      {/* Aktifkan listener tombol Back di semua halaman */}
      <AndroidBackHandler />
      
      {/* Konten halaman aktif akan dirender di sini */}
      <main className="w-full h-full">
        <Outlet />
      </main>
    </div>
  );
}
