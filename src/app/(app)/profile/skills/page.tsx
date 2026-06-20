'use client'

import { useState, useEffect } from 'react'
import { SkillSlider } from '@/components/features/skill/SkillSlider'
import { SkillRadarChart } from '@/components/features/skill/SkillRadarChart'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

const DEFAULT_SKILLS = [
  { name: 'Writing', value: 5 },
  { name: 'Design', value: 5 },
  { name: 'Coding', value: 5 },
  { name: 'Public Speaking', value: 5 },
  { name: 'Research', value: 5 },
  { name: 'Editing', value: 5 },
]

export default function SkillsPage() {
  const [skills, setSkills] = useState(DEFAULT_SKILLS)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    async function fetchSkills() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      // Load skill existing
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .eq('user_id', user.id)

      if (data && data.length > 0) {
        const mappedSkills = DEFAULT_SKILLS.map(ds => {
          const found = data.find(s => s.skill_name === ds.name)
          return found ? { name: ds.name, value: found.level } : ds
        })
        setSkills(mappedSkills)
      }
      setIsLoading(false)
    }
    fetchSkills()
  }, [router, supabase])

  const handleSkillChange = (name: string, newValue: number) => {
    setSkills(prev => prev.map(s => s.name === name ? { ...s, value: newValue } : s))
  }

  const handleSave = async () => {
    setIsSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) return

    const skillsToInsert = skills.map(s => ({
      user_id: user.id,
      skill_name: s.name,
      level: s.value
    }))

    // Hapus data lama lalu masukkan yang baru agar tidak duplikat
    await supabase.from('skills').delete().eq('user_id', user.id)
    const { error } = await supabase.from('skills').insert(skillsToInsert)

    if (error) {
      toast.error('Gagal menyimpan skill: ' + error.message)
    } else {
      toast.success('Profil skill berhasil disimpan!')
    }
    setIsSaving(false)
  }

  if (isLoading) return <div className="p-8 text-slate-400 flex justify-center">Memuat data...</div>

  return (
    <div className="max-w-5xl mx-auto space-y-8 mt-10">
      <div>
        <h1 className="text-3xl font-bold dark:text-white">Skill Assessment</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Atur tingkat kemampuanmu agar AI bisa memberikan tugas yang paling sesuai dengan keahlianmu.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Kolom Kiri: Slider */}
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader>
            <CardTitle>Tingkat Kemampuan</CardTitle>
            <CardDescription>Geser slider untuk menyesuaikan nilai (1-10)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {skills.map((skill) => (
              <SkillSlider 
                key={skill.name} 
                label={skill.name} 
                value={skill.value} 
                onChange={(val) => handleSkillChange(skill.name, val)} 
              />
            ))}
            <Button 
              onClick={handleSave} 
              disabled={isSaving} 
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white mt-8"
            >
              {isSaving ? "Menyimpan..." : "Simpan Profil Skill"}
            </Button>
          </CardContent>
        </Card>

        {/* Kolom Kanan: Radar Chart */}
        <Card className="dark:bg-slate-900 dark:border-slate-800 flex flex-col">
          <CardHeader>
            <CardTitle>Visualisasi Profil</CardTitle>
            <CardDescription>Bentuk radar kemapuanmu secara real-time</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex items-center justify-center">
            <SkillRadarChart data={skills} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}