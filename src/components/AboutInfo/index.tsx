import type { PokemonDetail } from '@/services/api'

interface AboutInfoProps {
  pokemon: PokemonDetail
}

const AboutInfo = ({ pokemon }: AboutInfoProps) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-blue-50 p-4 text-center dark:bg-gray-700">
          <p className="text-[8px] font-semibold uppercase text-gray-500 dark:text-gray-400">
            Height
          </p>
          <p className="mt-1 text-base font-bold text-gray-900 dark:text-white">
            {(pokemon.height / 10).toFixed(1)}m
          </p>
        </div>
        <div className="rounded-xl bg-blue-50 p-4 text-center dark:bg-gray-700">
          <p className="text-[8px] font-semibold uppercase text-gray-500 dark:text-gray-400">
            Weight
          </p>
          <p className="mt-1 text-base font-bold text-gray-900 dark:text-white">
            {(pokemon.weight / 10).toFixed(1)}kg
          </p>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-[10px] font-semibold uppercase text-gray-700 dark:text-gray-300">
          Abilities
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {pokemon.abilities.map((a) => (
            <div
              key={a.ability.name}
              className={`rounded-xl p-3 text-center shadow-sm ${
                a.is_hidden
                  ? 'bg-purple-100 dark:bg-purple-900'
                  : 'bg-indigo-100 dark:bg-indigo-900'
              }`}
            >
              <p className={`text-[8px] font-medium capitalize ${
                a.is_hidden
                  ? 'text-purple-700 dark:text-purple-300'
                  : 'text-indigo-700 dark:text-indigo-300'
              }`}>
                {a.ability.name.replace('-', ' ')}
              </p>
              {a.is_hidden && (
                <p className="mt-1 text-[6px] text-purple-500 dark:text-purple-400">
                  (hidden)
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-[10px] font-semibold uppercase text-gray-700 dark:text-gray-300">
          Moves
        </h3>
        <div className="max-h-60 overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            {pokemon.moves.slice(0, 40).map((m) => (
              <div
                key={m.move.name}
                className="rounded-xl bg-blue-50 p-3 text-center shadow-sm dark:bg-blue-900"
              >
                <p className="text-[8px] font-medium capitalize text-blue-700 dark:text-blue-300">
                  {m.move.name.replace('-', ' ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutInfo
