import React from "react"

export default function Button({ label, onClick }) {
  const buttonStyles =
    "px-4 py-2 rounded-full border border-white/15 text-white/70 " +
    "hover:text-white hover:border-white/40 transition cursor-pointer"

  return (
    <button onClick={onClick} className={buttonStyles}>
      {label}
    </button>
  )
}
