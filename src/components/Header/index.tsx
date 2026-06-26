import ThemeToggle from '@/components/ThemeToggle'

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <img
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
            alt="Pokeball"
            className="h-8 w-8"
          />
          <h1 className="font-heading text-sm font-bold text-white drop-shadow-md">
            Pokedex
          </h1>
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}

export default Header
