import { useState } from 'react'
import { getPokemonIdFromUrl, getPokemonSprite, getPokemonAnimatedSprite } from '@/services/api'

interface PokemonCardProps {
  name: string
  url: string
  onClick?: () => void
}

const PokemonCard = ({ name, url, onClick }: PokemonCardProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const id = getPokemonIdFromUrl(url)
  const staticSprite = getPokemonSprite(id)
  const animatedSprite = getPokemonAnimatedSprite(id)

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col items-center rounded-2xl border-2 border-blue-200 bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-500"
    >
      <div className="mb-3 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-700 dark:to-gray-600">
        {isHovered && animatedSprite ? (
          <img
            src={animatedSprite}
            alt={name}
            className="h-20 w-20 object-contain"
          />
        ) : (
          <img
            src={staticSprite}
            alt={name}
            className="h-20 w-20 object-contain transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
        )}
      </div>
      <h3 className="text-[9px] font-bold uppercase tracking-wider text-gray-700 dark:text-gray-200">
        {name}
      </h3>
      <span className="mt-1 text-[8px] text-gray-400 dark:text-gray-500">
        #{String(id).padStart(3, '0')}
      </span>
    </button>
  )
}

export default PokemonCard
