import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPrev: () => void
  onNext: () => void
}

const Pagination = ({ currentPage, totalPages, onPrev, onNext }: PaginationProps) => {
  return (
    <div className="flex items-center justify-center gap-4 py-4">
      <button
        onClick={onPrev}
        disabled={currentPage === 1}
        className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 text-white shadow-lg transition-all hover:bg-blue-600 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <span className="font-heading text-[9px] font-semibold text-gray-600 dark:text-gray-300">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={onNext}
        disabled={currentPage === totalPages}
        className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 text-white shadow-lg transition-all hover:bg-blue-600 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  )
}

export default Pagination
