'use client'

import { useState } from 'react'
import { Sparkles, TrendingUp, Calendar, MessageCircle, Video, Image, BookOpen, Zap } from 'lucide-react'
import ContentGenerator from '@/components/ContentGenerator'
import TrendingTopics from '@/components/TrendingTopics'
import WeeklyCalendar from '@/components/WeeklyCalendar'
import EngagementManager from '@/components/EngagementManager'
import AIToolsRecommendations from '@/components/AIToolsRecommendations'

export default function Home() {
  const [activeTab, setActiveTab] = useState('generator')

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-instagram-purple via-instagram-pink to-instagram-orange text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-8 h-8" />
              <h1 className="text-3xl font-bold">InstaGrowth AI</h1>
            </div>
            <p className="text-sm bg-white/20 px-4 py-2 rounded-full">AI-Powered Instagram Manager</p>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab('generator')}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'generator'
                  ? 'text-instagram-purple border-b-2 border-instagram-purple'
                  : 'text-gray-600 hover:text-instagram-purple'
              }`}
            >
              <Video className="w-5 h-5" />
              <span>Content Generator</span>
            </button>
            <button
              onClick={() => setActiveTab('trending')}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'trending'
                  ? 'text-instagram-purple border-b-2 border-instagram-purple'
                  : 'text-gray-600 hover:text-instagram-purple'
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span>Trending Topics</span>
            </button>
            <button
              onClick={() => setActiveTab('calendar')}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'calendar'
                  ? 'text-instagram-purple border-b-2 border-instagram-purple'
                  : 'text-gray-600 hover:text-instagram-purple'
              }`}
            >
              <Calendar className="w-5 h-5" />
              <span>Weekly Calendar</span>
            </button>
            <button
              onClick={() => setActiveTab('engagement')}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'engagement'
                  ? 'text-instagram-purple border-b-2 border-instagram-purple'
                  : 'text-gray-600 hover:text-instagram-purple'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              <span>Engagement</span>
            </button>
            <button
              onClick={() => setActiveTab('aitools')}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                activeTab === 'aitools'
                  ? 'text-instagram-purple border-b-2 border-instagram-purple'
                  : 'text-gray-600 hover:text-instagram-purple'
              }`}
            >
              <Zap className="w-5 h-5" />
              <span>AI Tools</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'generator' && <ContentGenerator />}
        {activeTab === 'trending' && <TrendingTopics />}
        {activeTab === 'calendar' && <WeeklyCalendar />}
        {activeTab === 'engagement' && <EngagementManager />}
        {activeTab === 'aitools' && <AIToolsRecommendations />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-sm">InstaGrowth AI - Grow your Instagram with smart content strategies 🚀</p>
        </div>
      </footer>
    </div>
  )
}
