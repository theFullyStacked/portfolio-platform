import { useState } from 'react'

function ProjectForm({ onAdd }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        image: ''
    })
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')
        setSuccess(false)
        if (!formData.title.trim() || !formData.description.trim()) {
            setError('Title and Description are required.')
            return
        }
        onAdd(formData)
        setFormData({ title: '', description: '', image: '' })
        setSuccess(true)
    }

    return (
        <div className="form-container">
            {error && <p className="error-message">{error}</p>}
            {success && <p className="success-message">Project added successfully!</p>}

            <form onSubmit={handleSubmit} className="project-form">
                <div className="form-group">
                    <label htmlFor="title">Project Title</label>
                    <input type="text" id="title" name="title"
                        value={formData.title} onChange={handleChange}
                        placeholder="e.g., Brand Identity — Luminos" />
                </div>
                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea id="description" name="description"
                        value={formData.description} onChange={handleChange}
                        placeholder="Describe the project..." />
                </div>
                <div className="form-group">
                    <label htmlFor="image">Image URL</label>
                    <input type="url" id="image" name="image"
                        value={formData.image} onChange={handleChange}
                        placeholder="https://example.com/image.jpg" />
                </div>
                <button type="submit" className="submit-btn">Add Project</button>
            </form>
        </div>
    )
}

export default ProjectForm