import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'

interface DetailNavigationProps {
  pokemonId: number
  onBack: () => void
  onPrev: () => void
  onNext: () => void
}

const DetailNavigation = ({ pokemonId, onBack, onPrev, onNext }: DetailNavigationProps) => {
  return (
    <div className="mb-4 flex items-center justify-between">
      <button
        onClick={onBack}
        className="flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-[10px] font-medium text-gray-700 shadow transition hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>
      <div className="flex gap-2">
        <button
          onClick={onPrev}
          disabled={pokemonId <= 1}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-700 shadow transition hover:bg-gray-50 disabled:opacity-30 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={onNext}
          disabled={pokemonId >= 1025}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-700 shadow transition hover:bg-gray-50 disabled:opacity-30 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export default DetailNavigation
