import React from "react"

export default function Card({ title, description, tags, onClick }) {
  const cardStyles = `
    cursor-pointer
    bg-white/5 backdrop-blur-md
    rounded-xl p-6
    border border-white/10
    transition-all duration-300 ease-out
    hover:border-emerald-400
    hover:scale-[1.03]
    hover:shadow-[0_0_25px_rgba(52,211,153,0.25)]
    active:scale-[0.98]
  `

  return (
    <div onClick={onClick} className={cardStyles}>
      <h3 className="font-semibold mb-1">{title}</h3>

      <p className="text-sm text-white/60 mb-3">
        {description}
      </p>

      <div className="text-sm text-emerald-400 font-mono tracking-wide space-x-2 uppercase">
        {tags.map((tag, index) => (
          <span key={`${tag}-${index}`}>{tag}</span>
        ))}
      </div>
    </div>
  )
}
