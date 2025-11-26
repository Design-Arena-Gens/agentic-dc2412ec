'use client'

import { useState } from 'react'
import { Calendar, Clock, Download, RefreshCw } from 'lucide-react'
import { format, addDays, startOfWeek } from 'date-fns'

interface ContentPost {
  time: string
  type: string
  content: string
  status: 'scheduled' | 'draft' | 'posted'
}

interface DaySchedule {
  day: string
  date: string
  posts: ContentPost[]
}

export default function WeeklyCalendar() {
  const [currentWeek, setCurrentWeek] = useState(new Date())

  const generateWeeklyCalendar = (): DaySchedule[] => {
    const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 })

    return [
      {
        day: 'Monday',
        date: format(weekStart, 'MMM d'),
        posts: [
          { time: '9:00 AM', type: 'Reel', content: 'AI Tool Tutorial - "5 ChatGPT prompts that changed my life"', status: 'scheduled' },
          { time: '6:00 PM', type: 'Story', content: 'Behind the scenes - workspace setup', status: 'scheduled' }
        ]
      },
      {
        day: 'Tuesday',
        date: format(addDays(weekStart, 1), 'MMM d'),
        posts: [
          { time: '10:00 AM', type: 'Carousel', content: '7 Free AI Tools for Content Creators', status: 'scheduled' },
          { time: '7:00 PM', type: 'Story', content: 'Poll: Which AI tool to review next?', status: 'scheduled' }
        ]
      },
      {
        day: 'Wednesday',
        date: format(addDays(weekStart, 2), 'MMM d'),
        posts: [
          { time: '11:00 AM', type: 'Reel', content: 'Quick Tip - "How I use AI to batch content"', status: 'draft' },
          { time: '8:00 PM', type: 'Story', content: 'Q&A Session - Answer follower questions', status: 'draft' }
        ]
      },
      {
        day: 'Thursday',
        date: format(addDays(weekStart, 3), 'MMM d'),
        posts: [
          { time: '9:00 AM', type: 'Infographic', content: 'AI vs Traditional Tools - Comparison chart', status: 'draft' },
          { time: '6:00 PM', type: 'Story', content: 'Trending audio test + engagement sticker', status: 'draft' }
        ]
      },
      {
        day: 'Friday',
        date: format(addDays(weekStart, 4), 'MMM d'),
        posts: [
          { time: '10:00 AM', type: 'Reel', content: 'Week recap - "My AI wins this week"', status: 'draft' },
          { time: '7:00 PM', type: 'Carousel', content: '5 Digital Business Ideas You Can Start Today', status: 'draft' }
        ]
      },
      {
        day: 'Saturday',
        date: format(addDays(weekStart, 5), 'MMM d'),
        posts: [
          { time: '11:00 AM', type: 'Reel', content: 'Trending topic - "This AI tool is going viral"', status: 'draft' },
          { time: '5:00 PM', type: 'Story', content: 'Weekend motivation + tip', status: 'draft' }
        ]
      },
      {
        day: 'Sunday',
        date: format(addDays(weekStart, 6), 'MMM d'),
        posts: [
          { time: '12:00 PM', type: 'Carousel', content: 'Weekly content planning guide', status: 'draft' },
          { time: '6:00 PM', type: 'Story', content: 'Preview next week\'s content', status: 'draft' }
        ]
      }
    ]
  }

  const [schedule, setSchedule] = useState<DaySchedule[]>(generateWeeklyCalendar())

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-green-100 text-green-800 border-green-300'
      case 'draft': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'posted': return 'bg-blue-100 text-blue-800 border-blue-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Reel': return '🎥'
      case 'Carousel': return '📱'
      case 'Story': return '📲'
      case 'Infographic': return '📊'
      default: return '📄'
    }
  }

  const downloadCalendar = () => {
    const calendarText = schedule.map(day =>
      `${day.day} - ${day.date}\n${day.posts.map(post =>
        `  ${post.time} | ${post.type} | ${post.content} [${post.status}]`
      ).join('\n')}`
    ).join('\n\n')

    const blob = new Blob([calendarText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'instagram-content-calendar.txt'
    a.click()
  }

  const regenerateCalendar = () => {
    setSchedule(generateWeeklyCalendar())
    alert('Calendar regenerated with new content ideas!')
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Calendar className="w-8 h-8 text-instagram-purple" />
            <h2 className="text-3xl font-bold text-gray-800">Weekly Content Calendar 📅</h2>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={regenerateCalendar}
              className="flex items-center space-x-2 px-4 py-2 bg-instagram-purple text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Regenerate</span>
            </button>
            <button
              onClick={downloadCalendar}
              className="flex items-center space-x-2 px-4 py-2 bg-instagram-pink text-white rounded-lg hover:bg-pink-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* Weekly Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border-2 border-purple-200">
            <p className="text-sm text-gray-600 font-medium">Total Posts</p>
            <p className="text-3xl font-bold text-instagram-purple">14</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border-2 border-green-200">
            <p className="text-sm text-gray-600 font-medium">Reels</p>
            <p className="text-3xl font-bold text-green-600">5</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border-2 border-blue-200">
            <p className="text-sm text-gray-600 font-medium">Carousels</p>
            <p className="text-3xl font-bold text-blue-600">4</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border-2 border-orange-200">
            <p className="text-sm text-gray-600 font-medium">Stories</p>
            <p className="text-3xl font-bold text-orange-600">5</p>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {schedule.map((daySchedule, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 border-2 border-gray-200 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{daySchedule.day}</h3>
                  <p className="text-sm text-gray-600">{daySchedule.date}</p>
                </div>
                <div className="bg-instagram-purple/10 rounded-full px-3 py-1">
                  <span className="text-sm font-semibold text-instagram-purple">{daySchedule.posts.length} posts</span>
                </div>
              </div>

              <div className="space-y-3">
                {daySchedule.posts.map((post, postIndex) => (
                  <div
                    key={postIndex}
                    className="bg-white rounded-lg p-4 border border-gray-200 hover:border-instagram-purple transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-semibold text-gray-700">{post.time}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(post.status)}`}>
                        {post.status}
                      </span>
                    </div>

                    <div className="flex items-start space-x-2">
                      <span className="text-xl">{getTypeIcon(post.type)}</span>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-gray-500 mb-1">{post.type}</p>
                        <p className="text-sm text-gray-800">{post.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Best Times to Post */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">⏰ Best Times to Post</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">Weekday Mornings</p>
              <p className="text-sm text-gray-600">9:00 AM - 11:00 AM</p>
              <p className="text-xs text-gray-500 mt-1">Best for: Educational content, tutorials</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">Evenings</p>
              <p className="text-sm text-gray-600">6:00 PM - 8:00 PM</p>
              <p className="text-xs text-gray-500 mt-1">Best for: Entertainment, viral content</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">Weekend Afternoon</p>
              <p className="text-sm text-gray-600">11:00 AM - 1:00 PM</p>
              <p className="text-xs text-gray-500 mt-1">Best for: Inspiration, lifestyle content</p>
            </div>
          </div>
        </div>

        {/* Weekly Strategy Tips */}
        <div className="mt-6 bg-yellow-50 rounded-xl p-6 border-2 border-yellow-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">💡 Weekly Strategy Tips</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start space-x-2">
              <span className="text-yellow-600 font-bold">✓</span>
              <span>Post 2x daily: 1 main feed post (Reel/Carousel) + 3-5 Stories</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-yellow-600 font-bold">✓</span>
              <span>Mix content types: 60% educational, 30% entertaining, 10% personal</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-yellow-600 font-bold">✓</span>
              <span>Batch create on Sundays for the entire week ahead</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-yellow-600 font-bold">✓</span>
              <span>Always have 2-3 backup posts ready for trending opportunities</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-yellow-600 font-bold">✓</span>
              <span>Engage with your audience within 1 hour after posting</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
