import { useEffect, useRef, useState, useCallback } from "react"
import axios from "axios"
import "./App.css"
import Button from "./Components/Button"
import Page from "./Components/Page"

const API_URL = "https://api.unsplash.com/search/photos"
const IMAGES_PER_PAGE = 24
const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_API_KEY

const COLLECTIONS = [
  {
    title: "Calm Study",
    description: "Focus-friendly desks, books, and soft light.",
    tags: ["STUDY DESK MINIMAL"],
  },
  {
    title: "Smart Work",
    description: "Modern tech, product shots, and sleek setups.",
    tags: ["TECHNOLOGY WORKSPACE"],
  },
  {
    title: "Urban Lines",
    description: "Clean architecture with sharp geometry.",
    tags: ["MODERN ARCHITECTURE FACADE"],
  },
  {
    title: "Green Escape",
    description: "Nature scenes to reset the mood.",
    tags: ["FOREST LANDSCAPE"],
  },
]

export default function App() {
  const searchInputRef = useRef(null)
  const collectionSectionRef = useRef(null)

  const [searchText, setSearchText] = useState("")
  const [photoList, setPhotoList] = useState([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  const totalPages = Math.max(1, Math.ceil(total / IMAGES_PER_PAGE))

  useEffect(() => {
    searchInputRef.current?.focus()
  }, [])

  const fetchImages = useCallback(async (term, pageNumber = 1) => {
    if (!term || !ACCESS_KEY) return

    try {
      const response = await axios.get(API_URL, {
        params: {
          query: term,
          page: pageNumber,
          per_page: IMAGES_PER_PAGE,
        },
        headers: {
          Authorization: `Client-ID ${ACCESS_KEY}`,
        },
      })

      setPhotoList(response.data.results || [])
      setTotal(response.data.total || 0)
      setPage(pageNumber)
    } catch (error) {
      console.error("Image fetch failed:", error)
    }
  }, [])

  const handleSearchClick = () => {
    fetchImages(searchText, 1)
  }

  const handleTagSearch = (tag) => {
    setSearchText(tag)
    fetchImages(tag, 1)
  }

  const changePage = async (newPage) => {
    if (newPage < 1 || newPage > totalPages) return
    await fetchImages(searchText, newPage)
    collectionSectionRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const searchFromCollection = async (title) => {
    setSearchText(title)
    await fetchImages(title, 1)
    collectionSectionRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* HEADER */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-pink-500 text-black flex items-center justify-center font-semibold">
              UG
            </div>
            <div>
              <p className="text-xs tracking-widest text-white/60">UNSPLASH GALLERY</p>
              <p className="text-lg font-medium">Guianne Xandler Birondo</p>
            </div>
          </div>

          <button
            onClick={() =>
              collectionSectionRef.current?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-4 py-2 rounded-full border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-black transition"
          >
            Collections
          </button>
        </header>

        {/* HERO */}
        <section className="flex gap-8">
          <div className="flex-1 rounded-[32px] bg-white/5 px-12 py-10 border border-white/10">
            <p className="text-[11px] tracking-[0.35em] text-pink-500 mb-4">
              CURATED SEARCH
            </p>
            <h1 className="text-4xl font-semibold leading-tight">
              Find the mood. Build the board.
            </h1>
            <p className="text-white/70 mt-4">
              Explore premium imagery with a clean, modern experience.
            </p>
          </div>
        </section>

        {/* SEARCH */}
        <section className="rounded-[32px] bg-white/5 px-10 py-8 border border-white/10">
          <div className="flex gap-4 mb-6">
            <input
              ref={searchInputRef}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search Now"
              className="flex-1 bg-black rounded-full px-6 py-4 text-white placeholder-white/40 focus:outline-none"
            />
            <button
              onClick={handleSearchClick}
              className="px-8 py-4 rounded-full bg-pink-500 text-black font-medium"
            >
              Search
            </button>
          </div>

          <div className="flex flex-wrap gap-3 mb-4">
            {["Technology", "F1", "Nature", "Japan", "Combat"].map(tag => (
              <Button key={tag} label={tag} onClick={() => handleTagSearch(tag)} />
            ))}
          </div>

          <div className="flex justify-between text-sm text-white/40">
            <span>{total} results</span>
            <span>Page {page}</span>
          </div>
        </section>

        {/* IMAGES */}
        <div className="grid grid-cols-4 gap-6 bg-black/80 p-6 rounded-xl">
          {photoList.map(photo => (
            <div key={photo.id} className="rounded-3xl overflow-hidden aspect-square">
              <img
                src={photo.urls.small}
                alt={photo.alt_description || "Unsplash image"}
                className="w-full h-full object-cover hover:scale-110 transition"
              />
            </div>
          ))}
        </div>

        {/* COLLECTIONS + PAGINATION */}
        <section
          ref={collectionSectionRef}
          className="bg-white/5 rounded-2xl p-8 border border-white/10"
        >
          <div className="flex gap-6 mb-8">
            {COLLECTIONS.map((item, index) => (
              <div
                key={index}
                onClick={() => searchFromCollection(item.title)}
                className="flex-1 max-w-xs bg-black/70 rounded-xl p-6 cursor-pointer border border-white/10 hover:border-pink-500 transition"
              >
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-white/60">{item.description}</p>
              </div>
            ))}
          </div>

          <Page
            currentPage={page}
            totalPages={totalPages}
            onPageChange={changePage}
          />
        </section>

      </div>
    </div>
  )
}
