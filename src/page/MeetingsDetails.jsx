
import React, { useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../utilite/navbar'
import {
  FaChevronRight,
  FaCalendarAlt,
  FaClock,
  FaPlay,
  FaSearch,
  FaFileAlt
} from 'react-icons/fa'
import './MeetingDetails.css'

const meetingsData = [
  {
    id: 1,
    title: 'Design Review',
    project: 'Project 1',
    date: 'December 18, 2025',
    time: '10:00 - 10:30 AM'
  },
  {
    id: 2,
    title: 'Frontend Retrospective',
    project: 'Project 1',
    date: 'December 18, 2025',
    time: '01:00 - 01:30 PM'
  },
  {
    id: 3,
    title: 'API Design Meeting',
    project: 'Project 2',
    date: 'December 18, 2025',
    time: '12:00 - 12:30 PM'
  }
]

const transcriptData = [
  {
    id: 1,
    time: '00:01',
    person: 'Mohanad Wahib',
    text: 'Good morning everyone. Thanks for joining on time. Today we will focus on reviewing the latest design updates and aligning on next steps.'
  },
  {
    id: 2,
    time: '00:40',
    person: 'Ahmed Hassan',
    text: 'Morning. I went through the new homepage design, and overall it looks cleaner, but I think we still have some usability issues to address.'
  },
  {
    id: 3,
    time: '01:23',
    person: 'Omar Khaled',
    text: 'I agree. The layout is better, but the call-to-action is not very clear, especially for first-time users.'
  },
  {
    id: 4,
    time: '02:01',
    person: 'Mohanad Wahib',
    text: 'From a UX perspective, the sign-up flow also feels a bit long. Users might drop off before completing the process.'
  },
  {
    id: 5,
    time: '04:48',
    person: 'Mahmoud Ashraf',
    text: 'That is a good point. Do you think we should reduce the number of required fields in the first step?'
  },
  {
    id: 6,
    time: '06:15',
    person: 'Nadir Mustafa',
    text: 'Good morning everyone. Let’s begin today’s meeting by reviewing the project timeline and assigning tasks for the next phase.'
  }
]

const summaryPoints = [
  'The team reviewed the latest homepage design and agreed on the proposed layout.',
  'Several usability improvements were suggested for the sign-up flow.',
  'Final color decisions were postponed to the next meeting.',
  'The design team was asked to update the wireframes based on feedback.',
  'A follow-up review was scheduled for next week.'
]

const MeetingDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const meeting = meetingsData.find((item) => item.id === Number(id))

  const [activeTab, setActiveTab] = useState('AI Summary')
  const [search, setSearch] = useState('')
  const [language, setLanguage] = useState('English')
  const [note, setNote] = useState('')
  const [comment, setComment] = useState('')

  const filteredTranscripts = useMemo(() => {
    return transcriptData.filter((item) =>
      `${item.person} ${item.text}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [search])

  if (!meeting) {
    return (
      <div className="meeting-details-page">
        <Navbar />
        <div className="meeting-not-found">
          <h2>Meeting not found</h2>
          <button onClick={() => navigate('/meettings')}>
            Back to Meetings
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="meeting-details-page">
      <Navbar />

      <main className="meeting-details-content">

        <div className="meeting-details-left">

          <div className="meeting-breadcrumb">
            <span onClick={() => navigate('/mettings')}>Meetings</span>
            <FaChevronRight />
            <strong>{meeting.title}</strong>
          </div>

          <h1>{meeting.title}</h1>

          <div className="meeting-meta">
            <span className="meeting-project">
              <FaFileAlt /> {meeting.project}
            </span>

            <div className="meeting-participants">
              <span>M</span>
              <span>A</span>
              <span>O</span>
              <span>S</span>
              <span>N</span>
            </div>

            <span><FaCalendarAlt /> {meeting.date}</span>
            <span><FaClock /> {meeting.time}</span>
          </div>

          {/* Video area */}
          <div className="meeting-video">
            <div className="video-placeholder">
              <div className="video-person">
                <span>Meeting Recording</span>
                <p>{meeting.title}</p>
              </div>

              <button
                className="video-play-btn"
                onClick={() => alert('Connect your meeting recording video here')}
                title="Play recording"
              >
                <FaPlay />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="meeting-detail-tabs">
            {['AI Summary', 'Note', 'Comments'].map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? 'active' : ''}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="meeting-tab-content">
            {activeTab === 'AI Summary' && (
              <div>
                <h2>AI Generate Summary</h2>
                <h3>Key Points</h3>

                <ul className="summary-points">
                  {summaryPoints.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'Note' && (
              <div className="meeting-note">
                <h2>Meeting Notes</h2>
                <textarea
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Write your meeting notes here..."
                />
                <button onClick={() => alert('Notes saved locally')}>
                  Save Note
                </button>
              </div>
            )}

            {activeTab === 'Comments' && (
              <div className="meeting-comments">
                <h2>Comments</h2>
                <textarea
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder="Write a comment..."
                />
                <button
                  onClick={() => {
                    if (comment.trim()) {
                      alert(`Comment: ${comment}`)
                      setComment('')
                    }
                  }}
                >
                  Add Comment
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Transcript panel */}
        <aside className="meeting-transcript-panel">

          <div className="transcript-heading">
            <h2>Meeting Transcripts</h2>

            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              <option>English</option>
              <option>French</option>
              <option>Arabic</option>
            </select>
          </div>

          <div className="transcript-search">
            <FaSearch />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search Transcript"
            />
          </div>

          <div className="transcript-list">
            {filteredTranscripts.length > 0 ? (
              filteredTranscripts.map((item) => (
                <div className="transcript-item" key={item.id}>
                  <div className="transcript-person">
                    <span className="transcript-time">{item.time}</span>
                    <span className="transcript-avatar">
                      {item.person.charAt(0)}
                    </span>
                    <strong>{item.person}</strong>
                  </div>

                  <p>{item.text}</p>
                </div>
              ))
            ) : (
              <p className="no-transcripts">No transcript found.</p>
            )}
          </div>

        </aside>
      </main>
    </div>
  )
}

export default MeetingDetails
