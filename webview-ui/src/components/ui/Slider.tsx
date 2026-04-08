interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}

export function Slider({ label, value, min, max, step = 1, onChange }: SliderProps) {
  return (
    <div className="flex items-center justify-between w-full py-6 px-10 gap-8">
      <span className="shrink-0">{label}</span>
      <div className="flex items-center gap-6">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-80 h-4 appearance-none bg-white/20 rounded-none cursor-pointer"
          style={{
            accentColor: 'var(--pixel-accent)',
          }}
        />
        <span className="text-sm w-20 text-right">{value}px</span>
      </div>
    </div>
  );
}
