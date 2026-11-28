
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../utilite/navbar'
import {
  FaChevronLeft,
  FaChevronRight,
  FaPlus,
  FaCalendarAlt
} from 'react-icons/fa'
import './Meetings.css'

const days = ['Mon', 'Tue', 'Wed', 'Thurs']
const hours = [9, 10, 11, 12, 13, 14, 15]

const initialMeetings = [
  { id: 1, title: 'Design Review', day: 0, hour: 9, time: '1:00 - 1:30 PM', people: '+5' },
  { id: 2, title: 'Frontend Retrospective', day: 0, hour: 13, time: '1:00 - 1:30 PM', people: '+7' },
  { id: 3, title: 'API Design Meeting', day: 1, hour: 12, time: '1:00 - 1:30 PM', people: '+4' },
  { id: 4, title: 'Design Review', day: 2, hour: 11, time: '1:00 - 1:30 PM', people: '+5' },
  { id: 5, title: 'Design Review', day: 2, hour: 12, time: '1:00 - 1:30 PM', people: '+4' },
  { id: 6, title: 'Alignment Meeting', day: 3, hour: 9, time: '1:00 - 1:30 PM', people: '+5' }
]

const Meettings = () => {
  const navigate = useNavigate()

  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 18))
  const [meetings, setMeetings] = useState(initialMeetings)
  const [view, setView] = useState('This Week')

  const monthName = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  })

  // الانتقال بين الأشهر
  const changeMonth = (amount) => {
    setCurrentDate((previousDate) =>
      new Date(
        previousDate.getFullYear(),
        previousDate.getMonth() + amount,
        18
      )
    )
  }

  // حساب تاريخ كل يوم في الأسبوع
  const getDayDate = (dayIndex) => {
    const date = new Date(currentDate)
    const currentDay = date.getDay()
    const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay

    date.setDate(date.getDate() + mondayOffset + dayIndex)

    return date.getDate()
  }

  // إضافة اجتماع تجريبي
  const addMeeting = () => {
    const newMeeting = {
      id: Date.now(),
      title: 'New Meeting',
      day: 0,
      hour: 14,
      time: '2:00 - 2:30 PM',
      people: '+1'
    }

    setMeetings((previousMeetings) => [
      ...previousMeetings,
      newMeeting
    ])
  }

  return (
    <div className="meetings-page">
      <Navbar />

      <main className="meetings-content">

        {/* Page heading */}
        <div className="meetings-heading">
          <h1>Meetings</h1>

          <button
            className="add-meeting-btn"
            onClick={addMeeting}
          >
            Add Meeting <FaPlus />
          </button>
        </div>

        {/* Month navigation */}
        <div className="meetings-toolbar">

          <div className="month-navigation">
            <button onClick={() => changeMonth(-1)}>
              <FaChevronLeft />
            </button>

            <h3>{monthName}</h3>

            <button onClick={() => changeMonth(1)}>
              <FaChevronRight />
            </button>
          </div>

          <select
            className="meeting-view-select"
            value={view}
            onChange={(event) => setView(event.target.value)}
          >
            <option>This Week</option>
            <option>Next Week</option>
            <option>This Month</option>
          </select>

        </div>

        {/* Calendar */}
        <div className="calendar-scroll">
          <div className="calendar">

            {/* Days header */}
            <div className="calendar-header">

              <div className="time-heading">
                Time
              </div>

              {days.map((day, index) => (
                <div
                  key={day}
                  className={`day-heading ${index === 0 ? 'today-column' : ''}`}
                >
                  <span>{index === 0 ? 'Today' : day}</span>
                  <strong>{getDayDate(index)}</strong>
                </div>
              ))}

            </div>

            {/* Hours and meetings */}
            {hours.map((hour) => (
              <div className="calendar-row" key={hour}>

                <div className="calendar-time">
                  {hour}:00
                </div>

                {days.map((day, dayIndex) => {
                  const dayMeetings = meetings.filter(
                    (meeting) =>
                      meeting.day === dayIndex &&
                      meeting.hour === hour
                  )

                  return (
                    <div
                      key={day}
                      className={`calendar-cell ${dayIndex === 0 ? 'today-column' : ''}`}
                    >

                      {dayMeetings.map((meeting) => (
                        <div
                          className="meeting-card"
                          key={meeting.id}
                        >
                          <h4
                            onClick={() => navigate(`/meetings/${meeting.id}`)}
                          >
                            {meeting.title}
                          </h4>

                          <p>{meeting.time}</p>

                          <div className="meeting-card-bottom">

                            <div className="meeting-people">
                              <span>M</span>
                              <span>A</span>
                              <small>{meeting.people}</small>
                            </div>

                            <button
                              onClick={() => navigate(`/meetings/${meeting.id}`)}
                            >
                              Join <FaPlus />
                            </button>

                          </div>
                        </div>
                      ))}

                      {!dayMeetings.length && (
                        <div className="empty-day">
                          <span>{day}</span>
                          <strong>{getDayDate(dayIndex)}</strong>
                        </div>
                      )}

                    </div>
                  )
                })}

              </div>
            ))}

          </div>
        </div>

      </main>
    </div>
  )
}

export default Meettings
