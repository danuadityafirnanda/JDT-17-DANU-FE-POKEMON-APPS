import { useState, useEffect } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PokemonImageCard from '@/components/PokemonImageCard'
import StatBar from '@/components/StatBar'
import AboutInfo from '@/components/AboutInfo'
import CatchButton from '@/components/CatchButton'
import DetailNavigation from '@/components/DetailNavigation'
import { getPokemonDetail } from '@/services/api'
import type { PokemonDetail as PokemonDetailType } from '@/services/api'
import { useMyPokemonStore } from '@/stores'

const PokemonDetailPage = () => {
  const { name } = useParams<{ name: string }>()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const fromPage = searchParams.get('fromPage') || '1'
  const [pokemon, setPokemon] = useState<PokemonDetailType | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'stats' | 'about'>('stats')
  const { addPokemon, pokemon: myPokemon } = useMyPokemonStore()

  useEffect(() => {
    const fetchPokemon = async () => {
      if (!name) return
      setLoading(true)
      try {
        const data = await getPokemonDetail(name)
        setPokemon(data)
      } catch (error) {
        console.error('Failed to fetch Pokemon detail:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchPokemon()
  }, [name])

  const handleCatch = () => {
    if (!pokemon) return

    const catchChance = Math.random()
    if (catchChance > 0.5) {
      const nickname = `${pokemon.name}-${Date.now().toString(36)}`
      addPokemon({
        id: pokemon.id,
        name: pokemon.name,
        nickname,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`,
      })
      alert(`Gotcha! ${pokemon.name} was caught!`)
    } else {
      alert(`Oh no! ${pokemon.name} broke free!`)
    }
  }

  const navigatePokemon = (direction: 'prev' | 'next') => {
    if (!pokemon) return
    const newId = direction === 'prev' ? pokemon.id - 1 : pokemon.id + 1
    if (newId > 0 && newId <= 1025) {
      getPokemonDetail(newId).then((data) => {
        navigate(`/pokemon/${data.name}?fromPage=${fromPage}`)
      })
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center bg-gradient-to-b from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-950">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
        </main>
        <Footer />
      </div>
    )
  }

  if (!pokemon) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center bg-gradient-to-b from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-950">
          <p className="text-sm text-gray-500">Pokemon not found</p>
        </main>
        <Footer />
      </div>
    )
  }

  const isCaught = myPokemon.some((p) => p.name === pokemon.name)

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-950">
        <div className="mx-auto max-w-2xl px-4 py-6">
          <DetailNavigation
            pokemonId={pokemon.id}
            onBack={() => navigate(`/?page=${fromPage}`)}
            onPrev={() => navigatePokemon('prev')}
            onNext={() => navigatePokemon('next')}
          />

          <PokemonImageCard pokemon={pokemon} />

          <div className="mt-6 flex rounded-2xl bg-white p-1 shadow-md dark:bg-gray-800">
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex-1 rounded-xl py-2.5 text-[10px] font-semibold transition ${
                activeTab === 'stats'
                  ? 'bg-blue-500 text-white shadow'
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
              }`}
            >
              Stats
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`flex-1 rounded-xl py-2.5 text-[10px] font-semibold transition ${
                activeTab === 'about'
                  ? 'bg-blue-500 text-white shadow'
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
              }`}
            >
              About
            </button>
          </div>

          <div className="mt-4 rounded-2xl bg-white p-6 shadow-md dark:bg-gray-800">
            {activeTab === 'stats' ? (
              <div className="space-y-4">
                {pokemon.stats.map((stat) => (
                  <StatBar key={stat.stat.name} stat={stat} />
                ))}
              </div>
            ) : (
              <AboutInfo pokemon={pokemon} />
            )}
          </div>

          <div className="mt-6 pb-4">
            <CatchButton isCaught={isCaught} onCatch={handleCatch} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default PokemonDetailPage
