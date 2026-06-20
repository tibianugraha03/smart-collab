import { RegisterForm } from '@/components/features/auth/RegisterForm'
import Link from 'next/link'

export default function RegisterPage() {
  return (
    <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="hidden md:flex flex-col justify-center p-12 bg-slate-900 text-white">
        <h1 className="text-4xl font-bold mb-4 tracking-tight">Smart Collab</h1>
        <p className="text-slate-400">Mulai kolaborasi cerdas bersama tim Anda hari ini.</p>
      </div>
      <div className="p-8 md:p-12 flex flex-col justify-center">
        <div className="mb-8">
          <h2 className="text-2xl font-bold dark:text-white">Buat Akun Baru</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Isi data di bawah untuk mendaftar</p>
        </div>
        <RegisterForm />
        <p className="mt-6 text-center text-sm dark:text-slate-400">
          Sudah punya akun? <Link href="/login" className="text-indigo-500 hover:underline font-medium">Login di sini</Link>
        </p>
      </div>
    </div>
  )
}