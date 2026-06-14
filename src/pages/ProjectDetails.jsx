import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function ProjectDetails() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [project, setProject] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetch(`http://localhost:3000/projects/${id}`)
            .then((res) => {
                if (!res.ok) throw new Error('Project not found')
                return res.json()
            })
            .then((data) => {
                setProject(data)
                setLoading(false)
            })
            .catch((err) => {
                setError(err.message)
                setLoading(false)
            })
    }, [id])

    if (loading) return <p className="status-message">Loading...</p>
    if (error) return <p className="status-message error">{error}</p>

    return (
        <div className="page-layout">
            <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
            <div className="project-details">
                {project.image && (
                    <img src={project.image} alt={project.title} className="project-details-image" />
                )}
                <div className="project-details-body">
                    <h1>{project.title}</h1>
                    <p className="project-description">{project.description}</p>
                </div>
            </div>
        </div>
    )
}

export default ProjectDetails