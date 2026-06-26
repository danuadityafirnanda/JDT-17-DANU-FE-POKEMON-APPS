import type { PokemonStat } from '@/services/api'

const STAT_MAX: Record<string, number> = {
  hp: 255,
  attack: 190,
  defense: 250,
  'special-attack': 194,
  'special-defense': 250,
  speed: 200,
}

interface StatBarProps {
  stat: PokemonStat
}

const StatBar = ({ stat }: StatBarProps) => {
  const maxVal = STAT_MAX[stat.stat.name] || 255
  const percentage = Math.min((stat.base_stat / maxVal) * 100, 100)

  return (
    <div>
      <div className="mb-1 flex justify-between text-[8px]">
        <span className="font-semibold uppercase text-gray-700 dark:text-gray-300">
          {stat.stat.name.replace('-', ' ')}
        </span>
        <span className="font-bold text-gray-900 dark:text-white">
          {stat.base_stat}
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            percentage > 70
              ? 'bg-green-500'
              : percentage > 40
                ? 'bg-yellow-500'
                : 'bg-red-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default StatBar
