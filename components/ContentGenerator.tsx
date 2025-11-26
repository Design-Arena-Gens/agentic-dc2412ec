'use client'

import { useState } from 'react'
import { Video, Image as ImageIcon, FileText, Copy, RefreshCw } from 'lucide-react'

export default function ContentGenerator() {
  const [contentType, setContentType] = useState<'reels' | 'carousel' | 'story'>('reels')
  const [niche, setNiche] = useState('AI Tools')
  const [generatedContent, setGeneratedContent] = useState<any>(null)

  const generateContent = () => {
    if (contentType === 'reels') {
      setGeneratedContent({
        type: 'reels',
        hook: "Wait... this AI tool just replaced my entire workflow! 🤯",
        script: `[0-3s] HOOK: "Wait... this AI tool just replaced my entire workflow!"
[4-8s] Show problem: "I used to spend 5 hours editing videos..."
[9-15s] Introduce solution: "Then I found this FREE AI tool"
[16-25s] Demo the tool: Show screen recording of the AI in action
[26-35s] Results: "Now I create content in 30 minutes"
[36-40s] CTA: "Link in bio - Comment 'AI' for the tool name!"`,
        audio: "Trending: 'Original Sound - Motivational Beat' or 'Aesthetic Vibes'",
        caption: `This AI tool literally changed my content game forever! 🎬✨

I was drowning in editing work, spending hours on what should take minutes. Then I discovered this absolute gem of a free AI tool, and everything shifted.

Now? I create better content in a fraction of the time. More time for strategy, more time for engagement, more time for growth.

The best part? It's completely FREE to start. No credit card, no catch. Just pure efficiency.

Want to know which tool I'm using? Drop a "AI" in the comments and I'll send you the link! 👇

#AITools #ContentCreation #ProductivityHacks #DigitalEntrepreneur #ContentCreator #SocialMediaGrowth #InstagramTips #AIForBusiness #WorkSmarter #ContentStrategy`,
        hashtags: "#AITools #ContentCreation #ProductivityHacks #DigitalEntrepreneur #ContentCreator #SocialMediaGrowth #InstagramTips #AIForBusiness #WorkSmarter #ContentStrategy #ReelsViral #InstagramReels #AIContentCreation #FreeAITools #SocialMediaTips",
      })
    } else if (contentType === 'carousel') {
      setGeneratedContent({
        type: 'carousel',
        slides: [
          {
            slide: 1,
            text: "5 FREE AI Tools That Will 10x Your Content Game in 2024 🚀\n\n(Save this for later!)"
          },
          {
            slide: 2,
            text: "1. ChatGPT\n\n✨ Create scripts, captions, and content ideas in seconds\n✅ Free tier available\n💡 Perfect for: Caption writing, brainstorming"
          },
          {
            slide: 3,
            text: "2. Canva AI\n\n✨ Generate stunning graphics with AI\n✅ Magic Design, Background Remover\n💡 Perfect for: Instagram posts, stories, infographics"
          },
          {
            slide: 4,
            text: "3. CapCut\n\n✨ AI-powered video editing\n✅ Auto-captions, effects, templates\n💡 Perfect for: Reels, TikToks, YouTube Shorts"
          },
          {
            slide: 5,
            text: "4. Runway ML\n\n✨ AI video generation & editing\n✅ Remove backgrounds, generate clips\n💡 Perfect for: B-roll, creative effects"
          },
          {
            slide: 6,
            text: "5. Notion AI\n\n✨ Organize content + AI writing assistant\n✅ Content calendar, brainstorming\n💡 Perfect for: Planning, productivity"
          },
          {
            slide: 7,
            text: "BONUS TIP:\n\nCombine these tools for maximum impact!\n\n📝 ChatGPT for ideas\n🎨 Canva for graphics\n🎬 CapCut for videos\n\nFollow @yourusername for more AI tips!"
          }
        ],
        caption: `The AI tools you need to dominate in 2024! 💪

I've tested dozens of AI tools, and these 5 are the ones I use EVERY. SINGLE. DAY.

They've helped me:
→ Cut content creation time by 70%
→ Increase engagement by 3x
→ Maintain consistency without burnout

And the best part? They're all FREE to get started! 🎉

Which one are you trying first? Let me know in the comments! 👇

PS: Save this post so you can come back to it whenever you need inspiration!

#AITools #ContentCreation #SocialMediaMarketing #DigitalBusiness #ContentStrategy #InstagramGrowth #CreatorEconomy #ProductivityTools #ContentCreatorTips #FreeTools`,
        hashtags: "#AITools #ContentCreation #SocialMediaMarketing #DigitalBusiness #ContentStrategy #InstagramGrowth #CreatorEconomy #ProductivityTools #ContentCreatorTips #FreeTools"
      })
    } else {
      setGeneratedContent({
        type: 'story',
        ideas: [
          {
            type: "Poll Story",
            content: "Which AI tool should I review next?\n\nA) Video editing AI\nB) Design AI\n\nVote now! 👇"
          },
          {
            type: "Quiz Story",
            content: "Can you guess?\n\nThis AI tool can create:\n• Images\n• Videos\n• Music\n• Code\n\nWhat is it? 🤔\n\n(Swipe up for the answer!)"
          },
          {
            type: "Behind-the-Scenes",
            content: "BTS: Creating today's reel using only FREE AI tools ✨\n\n[Show your workspace/screen]\n\nSwipe for the process →"
          },
          {
            type: "Quick Tip",
            content: "💡 Pro Tip:\n\nUse ChatGPT to analyze your top posts and create similar content!\n\nJust paste your caption and ask for variations.\n\nTry it and thank me later! 😉"
          },
          {
            type: "Engagement Story",
            content: "Drop a 🔥 if you want me to share my secret AI tools list!\n\n(I'll DM everyone who comments!)"
          }
        ],
        bestPractices: "• Post 3-5 stories daily\n• Use polls and quizzes for engagement\n• Add stickers (location, hashtags, mentions)\n• Keep text minimal and readable\n• Use trending music/effects"
      })
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Content Generator 🎬</h2>

        {/* Content Type Selection */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-3">Select Content Type</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setContentType('reels')}
              className={`flex items-center justify-center space-x-3 p-6 rounded-lg border-2 transition-all ${
                contentType === 'reels'
                  ? 'border-instagram-purple bg-purple-50 text-instagram-purple'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Video className="w-6 h-6" />
              <span className="font-semibold">Reels Script</span>
            </button>
            <button
              onClick={() => setContentType('carousel')}
              className={`flex items-center justify-center space-x-3 p-6 rounded-lg border-2 transition-all ${
                contentType === 'carousel'
                  ? 'border-instagram-purple bg-purple-50 text-instagram-purple'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <ImageIcon className="w-6 h-6" />
              <span className="font-semibold">Carousel Post</span>
            </button>
            <button
              onClick={() => setContentType('story')}
              className={`flex items-center justify-center space-x-3 p-6 rounded-lg border-2 transition-all ${
                contentType === 'story'
                  ? 'border-instagram-purple bg-purple-50 text-instagram-purple'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <FileText className="w-6 h-6" />
              <span className="font-semibold">Story Ideas</span>
            </button>
          </div>
        </div>

        {/* Niche Selection */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-3">Select Niche</label>
          <select
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-instagram-purple focus:border-transparent"
          >
            <option>AI Tools</option>
            <option>Digital Business</option>
            <option>Content Creation</option>
            <option>Social Media Marketing</option>
            <option>Productivity</option>
          </select>
        </div>

        {/* Generate Button */}
        <button
          onClick={generateContent}
          className="w-full bg-gradient-to-r from-instagram-purple to-instagram-pink text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Generate {contentType.charAt(0).toUpperCase() + contentType.slice(1)} Content</span>
        </button>

        {/* Generated Content Display */}
        {generatedContent && (
          <div className="mt-8 space-y-6">
            {generatedContent.type === 'reels' && (
              <>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg text-gray-800">🎯 Hook</h3>
                    <button
                      onClick={() => copyToClipboard(generatedContent.hook)}
                      className="text-instagram-purple hover:text-instagram-pink transition-colors"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-gray-700 font-medium">{generatedContent.hook}</p>
                </div>

                <div className="bg-white border-2 border-gray-200 p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg text-gray-800">📝 Full Script (15-40s)</h3>
                    <button
                      onClick={() => copyToClipboard(generatedContent.script)}
                      className="text-instagram-purple hover:text-instagram-pink transition-colors"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                  <pre className="text-gray-700 whitespace-pre-wrap font-mono text-sm">{generatedContent.script}</pre>
                </div>

                <div className="bg-yellow-50 p-6 rounded-lg border-2 border-yellow-200">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg text-gray-800">🎵 Trending Audio</h3>
                    <button
                      onClick={() => copyToClipboard(generatedContent.audio)}
                      className="text-instagram-purple hover:text-instagram-pink transition-colors"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-gray-700">{generatedContent.audio}</p>
                </div>

                <div className="bg-white border-2 border-gray-200 p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg text-gray-800">✍️ Caption</h3>
                    <button
                      onClick={() => copyToClipboard(generatedContent.caption)}
                      className="text-instagram-purple hover:text-instagram-pink transition-colors"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap">{generatedContent.caption}</p>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg text-gray-800">#️⃣ Hashtags</h3>
                    <button
                      onClick={() => copyToClipboard(generatedContent.hashtags)}
                      className="text-instagram-purple hover:text-instagram-pink transition-colors"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-gray-700">{generatedContent.hashtags}</p>
                </div>
              </>
            )}

            {generatedContent.type === 'carousel' && (
              <>
                <div className="space-y-4">
                  <h3 className="font-bold text-xl text-gray-800">📱 Carousel Slides</h3>
                  {generatedContent.slides.map((slide: any, index: number) => (
                    <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border-2 border-purple-200">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold text-gray-800">Slide {slide.slide}</h4>
                        <button
                          onClick={() => copyToClipboard(slide.text)}
                          className="text-instagram-purple hover:text-instagram-pink transition-colors"
                        >
                          <Copy className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-gray-700 whitespace-pre-wrap">{slide.text}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white border-2 border-gray-200 p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg text-gray-800">✍️ Caption</h3>
                    <button
                      onClick={() => copyToClipboard(generatedContent.caption)}
                      className="text-instagram-purple hover:text-instagram-pink transition-colors"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap">{generatedContent.caption}</p>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg text-gray-800">#️⃣ Hashtags</h3>
                    <button
                      onClick={() => copyToClipboard(generatedContent.hashtags)}
                      className="text-instagram-purple hover:text-instagram-pink transition-colors"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-gray-700">{generatedContent.hashtags}</p>
                </div>
              </>
            )}

            {generatedContent.type === 'story' && (
              <>
                <div className="space-y-4">
                  <h3 className="font-bold text-xl text-gray-800">📲 Story Ideas</h3>
                  {generatedContent.ideas.map((idea: any, index: number) => (
                    <div key={index} className="bg-gradient-to-br from-orange-50 to-yellow-50 p-6 rounded-lg border-2 border-orange-200">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold text-gray-800">{idea.type}</h4>
                        <button
                          onClick={() => copyToClipboard(idea.content)}
                          className="text-instagram-purple hover:text-instagram-pink transition-colors"
                        >
                          <Copy className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-gray-700 whitespace-pre-wrap">{idea.content}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
                  <h3 className="font-bold text-lg text-gray-800 mb-3">✅ Best Practices</h3>
                  <p className="text-gray-700 whitespace-pre-wrap">{generatedContent.bestPractices}</p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
