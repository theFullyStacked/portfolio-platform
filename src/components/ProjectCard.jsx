import { Link } from 'react-router-dom'

function ProjectCard({ project, onDelete }) {
    return (
        <div className="project-card">
            {project.image && (
                <img src={project.image} alt={project.title} className="project-image" />
            )}
            <div className="project-info">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="card-actions">
                    <Link to={`/projects/${project.id}`} className="view-btn">View Project</Link>
                    <button className="delete-btn" onClick={() => onDelete(project.id)}>Delete</button>
                </div>
            </div>
        </div>
    )
}

export default ProjectCard