import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useMyPokemonStore } from '@/stores'
import { Link } from 'react-router'
import { Trash2 } from 'lucide-react'

const MyPokemon = () => {
  const { pokemon, removePokemon } = useMyPokemonStore()

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-950">
        <div className="mx-auto max-w-4xl px-4 py-6">
          {pokemon.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <img
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/54.png"
                alt="Psyduck"
                className="mb-6 h-32 w-32 opacity-50"
              />
              <p className="font-heading text-[10px] font-semibold text-gray-500 dark:text-gray-400">
                You have no Pokemon yet!
              </p>
              <Link
                to="/"
                className="mt-4 rounded-xl bg-blue-500 px-6 py-2.5 text-[9px] font-semibold text-white shadow transition hover:bg-blue-600"
              >
                Go Catch Some!
              </Link>
            </div>
          ) : (
            <>
              <h2 className="mb-4 text-[11px] font-bold text-gray-800 dark:text-gray-200">
                My Pokemon ({pokemon.length})
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {pokemon.map((p) => (
                  <div
                    key={p.id + '-' + p.nickname}
                    className="group relative overflow-hidden rounded-2xl border-2 border-blue-200 bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
                  >
                    <Link to={`/pokemon/${p.name}`} className="block p-4">
                      <div className="flex justify-center">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-24 w-24 object-contain"
                          loading="lazy"
                        />
                      </div>
                      <p className="mt-2 text-center text-[9px] font-bold uppercase text-gray-700 dark:text-gray-200">
                        {p.name}
                      </p>
                      <p className="text-center text-[7px] text-gray-400 dark:text-gray-500">
                        &quot;{p.nickname}&quot;
                      </p>
                    </Link>
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        if (confirm(`Release ${p.name}?`)) {
                          removePokemon(p.id)
                        }
                      }}
                      className="absolute right-2 top-2 rounded-full bg-red-500 p-1.5 text-white opacity-0 shadow transition-opacity hover:bg-red-600 group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default MyPokemon
