'use client'

import { useState } from 'react'
import { MessageCircle, Send, ThumbsUp, Heart, Copy, RefreshCw } from 'lucide-react'

interface CommentScenario {
  comment: string
  context: string
  responses: string[]
}

export default function EngagementManager() {
  const [selectedTab, setSelectedTab] = useState<'comments' | 'dms'>('comments')

  const commentScenarios: CommentScenario[] = [
    {
      comment: "This is amazing! How do I get started?",
      context: "Enthusiastic follower wanting guidance",
      responses: [
        "So glad you loved it! 🙌 The best way to start is by following these 3 steps I shared in my recent carousel. Have you checked it out yet?",
        "Thanks so much! 🎉 I'd start with [specific tool/method] - it's beginner-friendly and FREE. Want me to DM you the link?",
        "Your enthusiasm made my day! ✨ Check the link in my bio for a step-by-step guide. Let me know if you have any questions!"
      ]
    },
    {
      comment: "Does this actually work or is it just hype?",
      context: "Skeptical user needs proof",
      responses: [
        "Great question! I was skeptical too until I tried it myself. Here's what happened after 30 days... [share specific result]. Happy to share more details if you're interested!",
        "I totally get the skepticism! That's why I document everything. Check my highlights for real results and behind-the-scenes. No fluff, just facts 📊",
        "Fair question! I've been using this for [X months] and here are my actual results: [specific metrics]. Would love to hear your experience if you try it!"
      ]
    },
    {
      comment: "Can you share the link?",
      context: "User wants resources",
      responses: [
        "Absolutely! Just sent it to your DMs 📩 Let me know if you have any questions!",
        "Yes! Link is in my bio under 'Resources' ➡️ Can't wait to hear what you think!",
        "For sure! I'll DM you right now with the link + a bonus tip I didn't share in the post 😉"
      ]
    },
    {
      comment: "This didn't work for me 😕",
      context: "User had negative experience",
      responses: [
        "Oh no! I'm sorry to hear that. Can you tell me what happened? I'd love to help troubleshoot - sometimes it's just a small tweak needed 💙",
        "That's frustrating! Let's figure out what went wrong. Mind if I DM you? I've helped others with similar issues and usually it's an easy fix!",
        "I appreciate you sharing that! Every situation is different. What specifically didn't work? Maybe I can suggest an alternative approach that fits better 🤔"
      ]
    },
    {
      comment: "Your content is so helpful! 🔥",
      context: "General appreciation",
      responses: [
        "Thank you so much! 🙏 Comments like this keep me motivated to share more. What topic should I cover next?",
        "This means the world to me! ❤️ I'm so glad it's helping you. Drop any questions below and I'll answer them!",
        "You just made my day! 🌟 Make sure to save my posts so you can reference them later. More content coming soon!"
      ]
    },
    {
      comment: "Can I do this as a complete beginner?",
      context: "Beginner seeking reassurance",
      responses: [
        "Absolutely! I was a complete beginner when I started too. In fact, that's why I created this content - to help people exactly where you are now 💪",
        "YES! That's the best part - you don't need any experience. Start with step 1 and take it one day at a time. You've got this! 🚀",
        "100%! I designed this specifically for beginners. Everything is explained step-by-step. And I'm here if you get stuck! 🙌"
      ]
    },
    {
      comment: "💯💯💯",
      context: "Emoji-only engagement",
      responses: [
        "Thank you! 🔥 Which part resonated with you the most?",
        "Appreciate you! 🙌 Have you tried this yet?",
        "Love the energy! ⚡ Let me know if you have any questions!"
      ]
    },
    {
      comment: "How much does this cost?",
      context: "Price inquiry",
      responses: [
        "Great news - the tools I shared are 100% FREE to start! Some have paid upgrades, but you can do everything I showed with the free versions 🎉",
        "Actually $0! All the tools I mentioned have generous free tiers. You only need to upgrade if you want advanced features. Start free and grow from there! 💰",
        "Zero cost to get started! That's the beauty of these AI tools - they're accessible to everyone. Check my bio for the full free tools list!"
      ]
    }
  ]

  const dmScenarios = [
    {
      scenario: "New follower introduction",
      dmReceived: "Hey! Just started following you. Love your content on AI tools!",
      responses: [
        "Welcome to the community! 🎉 So happy to have you here! What brought you to my page - are you working on anything specific with AI right now?",
        "Thanks so much for following! 🙌 I post new AI tool tips every [day/week]. What topic would you like me to cover next?",
        "Hey! Thanks for the follow and kind words! 😊 Feel free to DM me anytime with questions. I always reply!"
      ]
    },
    {
      scenario: "Tool recommendation request",
      dmReceived: "What's the best free AI video editor you recommend?",
      responses: [
        "Great question! For beginners, I'd say CapCut - it's free, easy to use, and has amazing AI features like auto-captions. For more advanced stuff, try Descript (free tier). What type of videos are you making?",
        "I use CapCut daily! It's 100% free and honestly better than most paid editors. Just made a tutorial on it - want me to send you the link?",
        "Depends on your needs! For quick social media videos → CapCut. For long-form with transcripts → Descript. Both have free versions. Which sounds more like what you need?"
      ]
    },
    {
      scenario: "Collaboration inquiry",
      dmReceived: "Would you be interested in collaborating?",
      responses: [
        "Hey! Thanks for reaching out! 🤝 I'd love to hear more about what you have in mind. Can you tell me a bit about your audience and what type of collab you're thinking?",
        "Appreciate you thinking of me! I'm selective with collabs to ensure it's valuable for my audience. Can you share your Instagram handle and what you're envisioning?",
        "Thanks for the interest! 🙏 I collaborate with creators who align with my content on [your niche]. Tell me more about your work and let's see if it's a good fit!"
      ]
    },
    {
      scenario: "Product/Service inquiry",
      dmReceived: "Do you offer 1-on-1 coaching or consulting?",
      responses: [
        "Thanks for your interest! Right now I'm focused on creating free content to help as many people as possible. However, I'm planning to open limited coaching spots in [timeframe]. Want me to add you to the waitlist?",
        "I appreciate you asking! I don't offer 1-on-1 right now, but I'm creating a comprehensive course that covers everything step-by-step. It'll be launching in [timeframe]. Interested in early access?",
        "Great question! While I'm not taking new clients at the moment, I have tons of free resources in my [bio/highlights]. Have you checked those out? They might answer your questions!"
      ]
    },
    {
      scenario: "Lead nurturing",
      dmReceived: "I've been following your tips but still struggling with consistency",
      responses: [
        "I totally understand - consistency is the hardest part! 💯 What's your biggest obstacle? Is it time, ideas, or something else? Let's figure out a system that works for YOU.",
        "You're not alone in this! Most people struggle with consistency at first. I created a simple 30-day content plan that helped me (and others). Want me to send it over?",
        "Real talk - consistency comes from having the right systems. I struggled too until I implemented [specific strategy]. Would love to help you set something similar up!"
      ]
    },
    {
      scenario: "Thank you message",
      dmReceived: "Just wanted to say thank you! Your content changed my approach to content creation 🙏",
      responses: [
        "This genuinely made my day! 😊 Thank YOU for taking action and trusting my advice. I'd love to hear more about what's working for you - might even feature your success story if you're interested!",
        "Wow, messages like this are why I do what I do! ❤️ So proud of you for implementing what you learned. Keep crushing it and please keep me updated on your progress!",
        "You're so welcome! 🙌 But YOU did the work - I just pointed you in the right direction. Would love to stay connected and see where your journey takes you!"
      ]
    }
  ]

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Response copied to clipboard!')
  }

  const engagementTips = [
    "Respond within 1 hour of posting for maximum algorithm boost",
    "Always ask a question back to keep the conversation going",
    "Use their name if possible - personalization increases connection",
    "Mirror their energy level (casual with casual, professional with professional)",
    "Turn engaged commenters into DM conversations for deeper connections",
    "Save response templates but always customize them slightly",
    "Thank users who tag friends - they're growing your reach!",
    "Acknowledge criticism gracefully - public responses show character"
  ]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center space-x-3 mb-6">
          <MessageCircle className="w-8 h-8 text-instagram-pink" />
          <h2 className="text-3xl font-bold text-gray-800">Engagement Manager 💬</h2>
        </div>

        {/* Tab Selection */}
        <div className="flex space-x-4 mb-8 border-b-2 border-gray-200">
          <button
            onClick={() => setSelectedTab('comments')}
            className={`px-6 py-3 font-semibold transition-all ${
              selectedTab === 'comments'
                ? 'text-instagram-purple border-b-2 border-instagram-purple -mb-0.5'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            📝 Comment Responses
          </button>
          <button
            onClick={() => setSelectedTab('dms')}
            className={`px-6 py-3 font-semibold transition-all ${
              selectedTab === 'dms'
                ? 'text-instagram-purple border-b-2 border-instagram-purple -mb-0.5'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            💌 DM Templates
          </button>
        </div>

        {/* Comments Section */}
        {selectedTab === 'comments' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-5 border-2 border-blue-200">
              <p className="text-gray-800 font-medium">
                <strong>💡 Pro Tip:</strong> These responses are designed to be friendly, authentic, and drive engagement.
                Always personalize them to match your brand voice!
              </p>
            </div>

            {commentScenarios.map((scenario, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
                <div className="mb-4">
                  <div className="flex items-start space-x-3 mb-2">
                    <MessageCircle className="w-5 h-5 text-instagram-purple mt-1" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 text-lg">"{scenario.comment}"</p>
                      <p className="text-sm text-gray-600 mt-1">Context: {scenario.context}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <Send className="w-4 h-4" />
                    <span>Suggested Responses:</span>
                  </p>
                  {scenario.responses.map((response, responseIndex) => (
                    <div
                      key={responseIndex}
                      className="bg-white rounded-lg p-4 border border-gray-200 hover:border-instagram-purple transition-all group"
                    >
                      <div className="flex items-start justify-between">
                        <p className="text-gray-800 flex-1 pr-4">{response}</p>
                        <button
                          onClick={() => copyToClipboard(response)}
                          className="text-gray-400 hover:text-instagram-purple transition-colors"
                        >
                          <Copy className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DMs Section */}
        {selectedTab === 'dms' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-5 border-2 border-pink-200">
              <p className="text-gray-800 font-medium">
                <strong>💡 Pro Tip:</strong> DMs are where followers become fans and fans become customers.
                Respond quickly and authentically to build strong relationships!
              </p>
            </div>

            {dmScenarios.map((scenario, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
                <div className="mb-4">
                  <p className="text-sm font-semibold text-instagram-purple mb-2">
                    Scenario: {scenario.scenario}
                  </p>
                  <div className="bg-white rounded-lg p-4 border-l-4 border-instagram-pink">
                    <p className="text-gray-800 font-medium">"{scenario.dmReceived}"</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <Send className="w-4 h-4" />
                    <span>Response Templates:</span>
                  </p>
                  {scenario.responses.map((response, responseIndex) => (
                    <div
                      key={responseIndex}
                      className="bg-white rounded-lg p-4 border border-gray-200 hover:border-instagram-pink transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <p className="text-gray-800 flex-1 pr-4">{response}</p>
                        <button
                          onClick={() => copyToClipboard(response)}
                          className="text-gray-400 hover:text-instagram-pink transition-colors"
                        >
                          <Copy className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Engagement Best Practices */}
        <div className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
            <ThumbsUp className="w-6 h-6 text-green-600" />
            <span>Engagement Best Practices</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {engagementTips.map((tip, index) => (
              <div key={index} className="bg-white rounded-lg p-4 flex items-start space-x-3">
                <Heart className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-700">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats Tracker */}
        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-2 border-yellow-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Track Your Engagement</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-gray-800">-- </p>
              <p className="text-sm text-gray-600">Comments replied today</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-gray-800">--</p>
              <p className="text-sm text-gray-600">DMs answered today</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-gray-800">--</p>
              <p className="text-sm text-gray-600">New followers engaged</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-gray-800">--</p>
              <p className="text-sm text-gray-600">Conversations started</p>
            </div>
          </div>
          <p className="text-xs text-gray-600 mt-4 text-center">
            💡 Tip: Manually track these daily to see your engagement patterns!
          </p>
        </div>

        {/* Goal Setting */}
        <div className="mt-6 bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">🎯 Weekly Engagement Goals</h3>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="w-5 h-5 text-instagram-purple" />
                <span className="text-gray-800">Respond to ALL comments within 1 hour</span>
              </label>
            </div>
            <div className="bg-white rounded-lg p-4">
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="w-5 h-5 text-instagram-purple" />
                <span className="text-gray-800">Answer at least 10 DMs per day</span>
              </label>
            </div>
            <div className="bg-white rounded-lg p-4">
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="w-5 h-5 text-instagram-purple" />
                <span className="text-gray-800">Start 5 new conversations with engaged followers</span>
              </label>
            </div>
            <div className="bg-white rounded-lg p-4">
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="w-5 h-5 text-instagram-purple" />
                <span className="text-gray-800">Convert 3 curious commenters into DM leads</span>
              </label>
            </div>
            <div className="bg-white rounded-lg p-4">
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="w-5 h-5 text-instagram-purple" />
                <span className="text-gray-800">Thank everyone who saves/shares your content</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
