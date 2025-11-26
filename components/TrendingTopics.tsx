'use client'

import { useState } from 'react'
import { TrendingUp, Flame, Sparkles, Copy } from 'lucide-react'

export default function TrendingTopics() {
  const trendingData = {
    aiTools: [
      {
        topic: "Free AI Video Generators",
        reason: "High search volume + Runway ML updates",
        contentIdea: "Test & compare 5 free AI video tools - which one wins?",
        hook: "I tested 5 FREE AI video tools so you don't have to...",
        viralPotential: 95
      },
      {
        topic: "ChatGPT-4 Prompts for Business",
        reason: "Evergreen content with high engagement",
        contentIdea: "10 game-changing ChatGPT prompts that grew my business",
        hook: "These ChatGPT prompts made me $10K this month...",
        viralPotential: 88
      },
      {
        topic: "AI vs Human Content",
        reason: "Controversial + trending discussions",
        contentIdea: "Can you spot which content is AI-generated? [Quiz format]",
        hook: "AI wrote half of my content... can you tell which half?",
        viralPotential: 92
      }
    ],
    digitalBusiness: [
      {
        topic: "Passive Income with AI",
        reason: "High interest in AI monetization",
        contentIdea: "5 ways I use AI to make passive income in 2024",
        hook: "AI is making me money while I sleep... here's how",
        viralPotential: 94
      },
      {
        topic: "One-Person Business Models",
        reason: "Solo entrepreneurship trending",
        contentIdea: "How I built a $100K/year business with zero employees",
        hook: "I quit my 9-5 and built this business alone...",
        viralPotential: 90
      },
      {
        topic: "Digital Products That Sell",
        reason: "Creator economy growth",
        contentIdea: "I sold $50K of digital products - here's what worked",
        hook: "My $3 digital product just hit $50K in sales...",
        viralPotential: 87
      }
    ],
    contentCreation: [
      {
        topic: "Faceless YouTube/Instagram",
        reason: "High growth niche + beginner friendly",
        contentIdea: "Grow without showing your face - complete guide",
        hook: "I gained 100K followers without showing my face...",
        viralPotential: 93
      },
      {
        topic: "Viral Hook Formulas",
        reason: "Evergreen + high engagement",
        contentIdea: "7 hook formulas that get millions of views",
        hook: "This hook formula went viral 15 times in a row...",
        viralPotential: 91
      },
      {
        topic: "Content Batching System",
        reason: "Productivity focus for creators",
        contentIdea: "How I create 30 days of content in 4 hours",
        hook: "I only work 4 hours a month on content...",
        viralPotential: 85
      }
    ]
  }

  const [selectedNiche, setSelectedNiche] = useState<'aiTools' | 'digitalBusiness' | 'contentCreation'>('aiTools')

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  const getCurrentTrends = () => {
    return trendingData[selectedNiche]
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="w-8 h-8 text-instagram-pink" />
          <h2 className="text-3xl font-bold text-gray-800">Trending Topics & Viral Ideas 🔥</h2>
        </div>

        {/* Niche Selection */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setSelectedNiche('aiTools')}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedNiche === 'aiTools'
                  ? 'border-instagram-purple bg-purple-50 text-instagram-purple font-semibold'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              🤖 AI Tools
            </button>
            <button
              onClick={() => setSelectedNiche('digitalBusiness')}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedNiche === 'digitalBusiness'
                  ? 'border-instagram-purple bg-purple-50 text-instagram-purple font-semibold'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              💼 Digital Business
            </button>
            <button
              onClick={() => setSelectedNiche('contentCreation')}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedNiche === 'contentCreation'
                  ? 'border-instagram-purple bg-purple-50 text-instagram-purple font-semibold'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              📱 Content Creation
            </button>
          </div>
        </div>

        {/* Trending Topics List */}
        <div className="space-y-6">
          {getCurrentTrends().map((trend, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 rounded-xl p-6 border-2 border-orange-200 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Flame className="w-6 h-6 text-orange-500" />
                  <h3 className="text-xl font-bold text-gray-800">{trend.topic}</h3>
                </div>
                <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded-full">
                  <Sparkles className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-semibold text-gray-700">{trend.viralPotential}% Viral Potential</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-white/60 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-600 mb-1">📊 Why It's Trending</p>
                  <p className="text-gray-800">{trend.reason}</p>
                </div>

                <div className="bg-white/60 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-600 mb-1">💡 Content Idea</p>
                  <div className="flex items-start justify-between">
                    <p className="text-gray-800 flex-1">{trend.contentIdea}</p>
                    <button
                      onClick={() => copyToClipboard(trend.contentIdea)}
                      className="ml-2 text-instagram-purple hover:text-instagram-pink transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-600 mb-1">🎯 Viral Hook</p>
                  <div className="flex items-start justify-between">
                    <p className="text-gray-800 font-medium flex-1">{trend.hook}</p>
                    <button
                      onClick={() => copyToClipboard(trend.hook)}
                      className="ml-2 text-instagram-purple hover:text-instagram-pink transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Trending Audio Section */}
        <div className="mt-8 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-2 border-yellow-300">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
            <span>🎵</span>
            <span>Trending Audio (This Week)</span>
          </h3>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">1. "Aesthetic Vibes - Lofi Beat"</p>
              <p className="text-sm text-gray-600">Perfect for: Educational content, productivity tips</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">2. "Motivational Speech - Epic Background"</p>
              <p className="text-sm text-gray-600">Perfect for: Transformation stories, before/after content</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">3. "Trending Dance Beat - Upbeat"</p>
              <p className="text-sm text-gray-600">Perfect for: Quick tips, fast-paced tutorials</p>
            </div>
          </div>
        </div>

        {/* Pro Tips Section */}
        <div className="mt-8 bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">💎 Pro Tips for Viral Content</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start space-x-2">
              <span className="text-blue-500 font-bold">•</span>
              <span>Post when your audience is most active (check Instagram Insights)</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-500 font-bold">•</span>
              <span>Hook viewers in the first 3 seconds or they'll scroll</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-500 font-bold">•</span>
              <span>Use trending audio within 24-48 hours for maximum reach</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-500 font-bold">•</span>
              <span>Create controversy or strong opinions (respectfully) for engagement</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-blue-500 font-bold">•</span>
              <span>Always include a clear CTA (Comment, Save, Share, Follow)</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
