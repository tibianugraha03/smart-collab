'use client'

import { Slider } from '@/components/ui/slider'

interface SkillSliderProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
}

export function SkillSlider({ label, value, onChange }: SkillSliderProps) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between">
        <span className="text-sm font-medium dark:text-slate-300">{label}</span>
        <span className="text-sm font-bold text-indigo-500">{value} / 10</span>
      </div>
      <Slider
        defaultValue={[value]}
        value={[value]}
        max={10}
        min={1}
        step={1}
        onValueChange={(vals) => onChange(vals[0])}
        className="w-full"
      />
    </div>
  )
}