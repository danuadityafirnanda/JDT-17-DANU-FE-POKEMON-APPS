import { getPokemonAnimatedSpriteFromSprites } from '@/services/api'
import TypeBadge from '@/components/TypeBadge'
import type { PokemonDetail } from '@/services/api'

interface PokemonImageCardProps {
  pokemon: PokemonDetail
}

const GRADIENT_MAP: Record<string, string> = {
  grass: 'from-green-400 to-green-600',
  fire: 'from-orange-400 to-red-500',
  water: 'from-blue-400 to-blue-600',
  electric: 'from-yellow-300 to-yellow-500',
  psychic: 'from-pink-400 to-purple-500',
  dragon: 'from-indigo-500 to-purple-600',
  dark: 'from-gray-600 to-gray-800',
  fairy: 'from-pink-300 to-pink-500',
  ice: 'from-cyan-300 to-blue-400',
  ground: 'from-amber-500 to-yellow-600',
  rock: 'from-stone-400 to-stone-600',
  bug: 'from-lime-400 to-green-500',
  poison: 'from-purple-400 to-purple-600',
  flying: 'from-sky-300 to-indigo-400',
  normal: 'from-gray-300 to-gray-500',
  fighting: 'from-red-500 to-orange-600',
  ghost: 'from-purple-500 to-indigo-600',
  steel: 'from-slate-400 to-slate-600',
}

const PokemonImageCard = ({ pokemon }: PokemonImageCardProps) => {
  const primaryType = pokemon.types[0]?.type.name || 'normal'
  const gradient = GRADIENT_MAP[primaryType] || 'from-gray-400 to-gray-600'
  const animatedSprite = getPokemonAnimatedSpriteFromSprites(pokemon.sprites)

  return (
    <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} p-6 shadow-xl`}>
      <div className="absolute right-4 top-4 text-5xl font-bold text-white/20">
        #{String(pokemon.id).padStart(3, '0')}
      </div>
      <div className="flex flex-col items-center">
        {animatedSprite ? (
          <img
            src={animatedSprite}
            alt={pokemon.name}
            className="h-48 w-48 object-contain drop-shadow-2xl"
          />
        ) : (
          <img
            src={pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default}
            alt={pokemon.name}
            className="h-48 w-48 object-contain drop-shadow-2xl"
          />
        )}
        <h1 className="mt-2 text-lg font-bold uppercase text-white drop-shadow-md">
          {pokemon.name}
        </h1>
        <div className="mt-2">
          <TypeBadge types={pokemon.types} />
        </div>
      </div>
    </div>
  )
}

export default PokemonImageCard
