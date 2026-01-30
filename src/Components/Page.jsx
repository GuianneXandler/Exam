import React from "react"

export default function Page({ currentPage, totalPages, onPageChange }) {
  const maxVisible = 5

  let start = Math.max(1, currentPage - Math.floor(maxVisible / 2))
  let end = start + maxVisible - 1

  if (end > totalPages) {
    end = totalPages
    start = Math.max(1, end - maxVisible + 1)
  }

  const pages = Array.from(
    { length: end - start + 1 },
    (_, i) => start + i
  )

  const baseBtn =
    "px-3 py-1 rounded bg-white/10 text-white/70 transition-all duration-200 " +
    "hover:bg-white/20 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"

  const numberBtn =
    "px-4 py-1 rounded transition-all duration-200 active:scale-95"

  return (
    <div className="flex space-x-2 mt-6 justify-center items-center">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={baseBtn}
      >
        Previous
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? "page" : undefined}
          className={`${numberBtn} ${
            page === currentPage
              ? "bg-emerald-400 text-black"
              : "bg-white/10 text-white/70 hover:bg-white/20"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={baseBtn}
      >
        Next
      </button>
    </div>
  )
}
