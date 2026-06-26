import { useState, useEffect, useCallback } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PokemonCard from '@/components/PokemonCard'
import Pagination from '@/components/Pagination'
import { getPokemonList, type PokemonListItem } from '@/services/api'
import { useNavigate, useSearchParams } from 'react-router'

const ITEMS_PER_PAGE = 20

const Home = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [pokemonList, setPokemonList] = useState<PokemonListItem[]>([])
  const [loading, setLoading] = useState(true)
  const currentPage = parseInt(searchParams.get('page') || '1', 10)
  const [totalPages, setTotalPages] = useState(1)

  const fetchPokemon = useCallback(async (page: number) => {
    setLoading(true)
    try {
      const offset = (page - 1) * ITEMS_PER_PAGE
      const data = await getPokemonList(offset, ITEMS_PER_PAGE)
      setPokemonList(data.results)
      setTotalPages(Math.ceil(data.count / ITEMS_PER_PAGE))
    } catch (error) {
      console.error('Failed to fetch Pokemon:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPokemon(currentPage)
  }, [currentPage, fetchPokemon])

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setSearchParams({ page: String(currentPage - 1) })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setSearchParams({ page: String(currentPage + 1) })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-950">
        <div className="mx-auto max-w-4xl px-4 py-6">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
            </div>
          ) : (
            <>
              <div className="mb-6 grid grid-cols-2 gap-4">
                {pokemonList.map((pokemon) => (
                  <PokemonCard
                    key={pokemon.name}
                    name={pokemon.name}
                    url={pokemon.url}
                    onClick={() => navigate(`/pokemon/${pokemon.name}?fromPage=${currentPage}`)}
                  />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPrev={handlePrevPage}
                onNext={handleNextPage}
              />
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Home
