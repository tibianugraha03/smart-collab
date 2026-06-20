import { LoginForm } from '@/components/features/auth/LoginForm'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      {/* Bagian Kiri: Branding (Navy/Slate style) */}
      <div className="hidden md:flex flex-col justify-center p-12 bg-slate-900 text-white">
        <h1 className="text-4xl font-bold mb-4 tracking-tight">Smart Collab</h1>
        <p className="text-slate-400">AI-Powered Team Task Management.</p>
      </div>
      {/* Bagian Kanan: Form */}
      <div className="p-8 md:p-12 flex flex-col justify-center">
        <div className="mb-8">
          <h2 className="text-2xl font-bold dark:text-white">Selamat Datang Kembali</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Silakan login ke akun Anda</p>
        </div>
        <LoginForm />
        <p className="mt-6 text-center text-sm dark:text-slate-400">
          Belum punya akun? <Link href="/register" className="text-indigo-500 hover:underline font-medium">Daftar di sini</Link>
        </p>
      </div>
    </div>
  )
}