import { useState, useEffect } from 'react'
import ProjectList from '../components/ProjectList'
import SearchBar from '../components/SearchBar'

function Home() {
  const [projects, setProjects] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetch('http://localhost:3000/projects')
      .then((res) => res.json())
      .then((data) => setProjects(data))
  }, [])

  const handleDelete = (id) => {
    fetch(`http://localhost:3000/projects/${id}`, { method: 'DELETE' })
      .then(() => setProjects((prev) => prev.filter((p) => p.id !== id)))
      .catch(() => alert('Could not delete. Is json-server running?'))
  }

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="home">
      <section className="home-hero">
        <h1>Our Work</h1>
        <p>A look at some of our past projects.</p>
      </section>
      <SearchBar query={query} onChange={setQuery} />
      <ProjectList projects={filtered} onDelete={handleDelete} />
    </div>
  )
}

export default Home