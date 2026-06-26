import axios from 'axios'

const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
})

export interface PokemonListItem {
  name: string
  url: string
}

export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export interface PokemonType {
  slot: number
  type: {
    name: string
    url: string
  }
}

export interface PokemonStat {
  base_stat: number
  effort: number
  stat: {
    name: string
    url: string
  }
}

export interface PokemonAbility {
  ability: {
    name: string
    url: string
  }
  is_hidden: boolean
  slot: number
}

export interface PokemonMove {
  move: {
    name: string
    url: string
  }
}

export interface PokemonSprites {
  front_default: string
  front_shiny: string
  back_default: string
  back_shiny: string
  other?: {
    'official-artwork'?: {
      front_default: string
      front_shiny: string
    }
  }
  versions?: {
    'generation-v'?: {
      'black-white'?: {
        animated?: {
          front_default: string
          front_shiny: string
          back_default: string
          back_shiny: string
        }
      }
    }
  }
}

export interface PokemonDetail {
  id: number
  name: string
  height: number
  weight: number
  sprites: PokemonSprites
  types: PokemonType[]
  stats: PokemonStat[]
  abilities: PokemonAbility[]
  moves: PokemonMove[]
}

export const getPokemonList = async (offset: number, limit: number): Promise<PokemonListResponse> => {
  const response = await api.get<PokemonListResponse>(`/pokemon?offset=${offset}&limit=${limit}`)
  return response.data
}

export const getPokemonDetail = async (nameOrId: string | number): Promise<PokemonDetail> => {
  const response = await api.get<PokemonDetail>(`/pokemon/${nameOrId}`)
  return response.data
}

export const getPokemonIdFromUrl = (url: string): number => {
  const matches = url.match(/\/(\d+)\/$/)
  return matches ? parseInt(matches[1], 10) : 0
}

export const getPokemonSprite = (id: number): string => {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

export const getPokemonSpriteFallback = (id: number): string => {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
}

export const getPokemonAnimatedSprite = (id: number): string => {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${id}.gif`
}

export const getPokemonAnimatedSpriteFromSprites = (sprites: PokemonSprites): string => {
  return sprites.versions?.['generation-v']?.['black-white']?.animated?.front_default || ''
}
