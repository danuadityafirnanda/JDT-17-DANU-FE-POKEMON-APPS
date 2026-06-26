import { createBrowserRouter } from 'react-router'
import Home from '@/pages/Home'
import PokemonDetail from '@/pages/PokemonDetail'
import MyPokemon from '@/pages/MyPokemon'

export const routes = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/pokemon/:name',
    element: <PokemonDetail />,
  },
  {
    path: '/my-pokemon',
    element: <MyPokemon />,
  },
])
