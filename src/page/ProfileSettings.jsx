
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../utilite/navbar'
import { FaPen, FaCheck } from 'react-icons/fa'
import './ProfileSettings.css'

const defaultProfile = {
  fullName: 'Mohamed Salah',
  jobTitle: 'Senior UI/UX Designer',
  email: 'Admin@Example.com',
  phone: '+20 (123) 456-9878',
  availability: 'Available',
  experience: '6 Years',
  currentTeam: 'CollabSpace – Web Platform',
  about: 'Experienced UI/UX Designer with over 5 years of experience in creating user-centered digital experiences.'
}

const ProfileSettings = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState(() => {
    try {
      return {
        ...defaultProfile,
        ...JSON.parse(localStorage.getItem('collabspace-profile') || '{}')
      }
    } catch {
      return defaultProfile
    }
  })

  const [savedMessage, setSavedMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    localStorage.setItem(
      'collabspace-profile',
      JSON.stringify(formData)
    )

    setSavedMessage('Your profile has been saved successfully.')
  }

  return (
    <div className="profile-settings-page">
      <Navbar />

      <main className="profile-settings-content">

        <div className="settings-profile-heading">
          <div className="settings-avatar">
            <span>MS</span>
            <button
              type="button"
              title="Change profile photo"
              onClick={() => alert('Photo upload will be added later.')}
            >
              <FaPen />
            </button>
          </div>

          <h1>{formData.fullName}</h1>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Personal information */}
          <div className="settings-section">

            <div className="settings-description">
              <h3>Personal Info</h3>
              <p>You can change your personal information settings here.</p>
            </div>

            <div className="settings-fields-card">

              <div className="settings-field">
                <label>Full Name</label>
                <input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="settings-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="settings-field">
                <label>Phone Number</label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="settings-field">
                <label>Availability Status</label>
                <select
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                >
                  <option>Available</option>
                  <option>Busy</option>
                  <option>Unavailable</option>
                </select>
              </div>

            </div>
          </div>

          {/* Experience */}
          <div className="settings-section">

            <div className="settings-description">
              <h3>Experience</h3>
              <p>You can change Experience settings here.</p>
            </div>

            <div className="settings-fields-card">

              <div className="settings-field">
                <label>Job Title</label>
                <input
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                />
              </div>

              <div className="settings-field">
                <label>Years of Experience</label>
                <input
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                />
              </div>

              <div className="settings-field full-field">
                <label>Current Team / Project</label>
                <input
                  name="currentTeam"
                  value={formData.currentTeam}
                  onChange={handleChange}
                />
              </div>

            </div>
          </div>

          <div className="settings-save-area">
            {savedMessage && (
              <p className="settings-saved-message">
                {savedMessage}
              </p>
            )}

            <button type="submit" className="settings-save-btn">
              Save <FaCheck />
            </button>
          </div>

        </form>

      </main>
    </div>
  )
}

export default ProfileSettings
