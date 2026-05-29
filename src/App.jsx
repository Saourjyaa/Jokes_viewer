import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [jokes, setJokes] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect (()=>{
    const controller = new AbortController()
    async function fetchJoke() {
      setLoading(true)
      const response = await fetch("https://api.freeapi.app/api/v1/public/randomjokes",
         { signal: controller.signal })
      const data = await response.json()
      setJokes(data?.data?.data ?? [])
      setLoading(false)
    }
    fetchJoke()
    return () => controller.abort()
  },[])
  return (
    <>
      <div className="page">
        <header className="page-header">
          <p className="eyebrow">Daily Chuckles</p>
          <h1 className="page-title">Jokes Bento</h1>
          <p className="page-subtitle">Fresh slices of humor served in comic panels.</p>
        </header>
        <section className="jokes-grid">
          {loading ? (
            <div className="joke-card loading-card">
              <p className="joke-text">Loading jokes...</p>
              <span className="joke-tag">please wait</span>
            </div>
          ) : jokes.length === 0 ? (
            <div className="joke-card empty-card">
              <p className="joke-text">No jokes yet. Try refreshing.</p>
              <span className="joke-tag">empty tray</span>
            </div>
          ) : (
            jokes.map((joke, index) => (
              <article className="joke-card" key={joke.id}>
                <p className="joke-text">{joke.content}</p>
                <span className="joke-tag">#{index + 1}</span>
              </article>
            ))
          )}
        </section>
      </div>
    </>
  )
}

export default App
