
import React, { useRef, useState } from 'react'
import {
  FaFilePdf,
  FaDownload,
  FaPlus
} from 'react-icons/fa'
import './ProjectFiles.css'

const initialFiles = Array.from({ length: 9 }, (_, index) => ({
  id: index + 1,
  name: 'Design mockups',
  owner: 'Ahmed Hassan',
  size: '6.4 MB',
  time: '1h ago',
  url: null
}))

const ProjectFiles = () => {
  const [files, setFiles] = useState(initialFiles)
  const fileInputRef = useRef(null)

  const handleUpload = (event) => {
    const selectedFiles = Array.from(event.target.files || [])

    if (selectedFiles.length === 0) return

    const uploadedFiles = selectedFiles.map((file, index) => ({
      id: `${Date.now()}-${index}`,
      name: file.name,
      owner: 'You',
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      time: 'Just now',
      url: URL.createObjectURL(file)
    }))

    setFiles((previousFiles) => [
      ...uploadedFiles,
      ...previousFiles
    ])

    // يسمح باختيار نفس الملف مرة أخرى
    event.target.value = ''
  }

  const handleDownload = (file) => {
    if (!file.url) {
      alert('هذا ملف تجريبي. ارفع ملفاً حقيقياً لتتمكن من تحميله.')
      return
    }

    const link = document.createElement('a')
    link.href = file.url
    link.download = file.name
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  const renderFileCard = (file) => (
    <div className="file-card" key={file.id}>
      <div className="file-pdf-icon">
        <FaFilePdf />
      </div>

      <div className="file-info">
        <h4>{file.name}</h4>
        <p>By {file.owner}</p>
        <span>{file.size} • {file.time}</span>
      </div>

      <button
        className="file-download-btn"
        onClick={() => handleDownload(file)}
        title="Download file"
      >
        <FaDownload />
      </button>
    </div>
  )

  return (
    <div className="project-files">

      {/* Recent Files */}
      <section className="files-section">
        <h2 className="files-section-title">Recent Files</h2>

        <div className="files-grid recent-files-grid">
          {files.slice(0, 3).map((renderFileCard))}
        </div>
      </section>

      {/* All Files */}
      <section className="files-section all-files-section">
        <div className="all-files-heading">
          <h2 className="files-section-title">All Files</h2>

          <button
            className="upload-file-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            Upload File <FaPlus />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            hidden
            onChange={handleUpload}
          />
        </div>

        <div className="files-grid">
          {files.map(renderFileCard)}
        </div>
      </section>

    </div>
  )
}

export default ProjectFiles
