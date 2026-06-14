import { useNavigate } from 'react-router-dom'
import ProjectForm from '../components/ProjectForm'

function AddProject() {
    const navigate = useNavigate()
    const handleAdd = (newProject) => {
        fetch('http://localhost:3000/projects', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newProject)
        })
            .then((res) => res.json())
            .then(() => navigate('/'))
            .catch(() => alert('Could not save. Is json-server running?'))
    }

    return (
        <div className="page-layout">
            <div className="page-header">
                <h1>Add a Project</h1>
                <p>Fill in project details below.</p>
            </div>
            <ProjectForm onAdd={handleAdd} />
        </div>
    )
}

export default AddProject