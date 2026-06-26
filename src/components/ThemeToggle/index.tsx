import { useThemeStore } from '@/stores'
import { Switch } from '@/components/ui/switch'
import { Moon, Sun } from 'lucide-react'

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useThemeStore()

  return (
    <div className="flex items-center gap-2">
      <Sun className="h-4 w-4 text-yellow-300" />
      <Switch
        checked={isDark}
        onCheckedChange={toggleTheme}
        className="data-[state=checked]:bg-yellow-400"
      />
      <Moon className="h-4 w-4 text-white" />
    </div>
  )
}

export default ThemeToggle
