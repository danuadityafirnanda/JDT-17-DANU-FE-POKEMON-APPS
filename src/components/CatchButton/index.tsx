interface CatchButtonProps {
  isCaught: boolean
  onCatch: () => void
}

const CatchButton = ({ isCaught, onCatch }: CatchButtonProps) => {
  return (
    <button
      onClick={onCatch}
      disabled={isCaught}
      className={`w-full rounded-2xl py-4 text-[10px] font-bold uppercase tracking-wider shadow-lg transition-all ${
        isCaught
          ? 'cursor-not-allowed bg-gray-400 text-gray-200'
          : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:-translate-y-0.5 hover:from-blue-600 hover:to-indigo-700 hover:shadow-xl active:translate-y-0'
      }`}
    >
      {isCaught ? 'Already Caught!' : 'Catch!!!'}
    </button>
  )
}

export default CatchButton
