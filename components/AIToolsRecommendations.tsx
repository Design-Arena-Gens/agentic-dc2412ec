'use client'

import { Zap, Video, Image, Type, Music, Code, Sparkles, ExternalLink } from 'lucide-react'

export default function AIToolsRecommendations() {
  const aiTools = [
    {
      category: 'Video Generation & Editing',
      icon: <Video className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      tools: [
        {
          name: 'CapCut',
          description: 'AI-powered video editing with auto-captions, effects, and templates',
          features: ['Auto-captions', 'Background removal', 'Templates', 'Effects'],
          price: 'Free',
          bestFor: 'Reels & TikToks',
          link: 'https://capcut.com'
        },
        {
          name: 'Runway ML',
          description: 'Advanced AI video generation and editing tools',
          features: ['Text-to-video', 'Remove backgrounds', 'Motion tracking', 'Green screen'],
          price: 'Free tier + Paid',
          bestFor: 'Creative effects',
          link: 'https://runwayml.com'
        },
        {
          name: 'Descript',
          description: 'Edit videos by editing text transcripts',
          features: ['Text-based editing', 'Remove filler words', 'Studio sound', 'Screen recording'],
          price: 'Free tier + Paid',
          bestFor: 'Podcasts & tutorials',
          link: 'https://descript.com'
        },
        {
          name: 'Invideo AI',
          description: 'Create videos from text prompts instantly',
          features: ['Text-to-video', 'Stock footage', 'Voiceovers', 'Music'],
          price: 'Free tier + Paid',
          bestFor: 'Quick video creation',
          link: 'https://invideo.io'
        }
      ]
    },
    {
      category: 'Image & Graphic Design',
      icon: <Image className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      tools: [
        {
          name: 'Canva AI',
          description: 'Design graphics with AI-powered features',
          features: ['Magic Design', 'Background Remover', 'Magic Write', 'Templates'],
          price: 'Free + Pro',
          bestFor: 'Instagram posts & stories',
          link: 'https://canva.com'
        },
        {
          name: 'Midjourney',
          description: 'Generate stunning AI images from text',
          features: ['Text-to-image', 'Style variations', 'High quality', 'Commercial use'],
          price: 'Paid ($10/mo)',
          bestFor: 'Unique visuals',
          link: 'https://midjourney.com'
        },
        {
          name: 'Remove.bg',
          description: 'AI background removal in seconds',
          features: ['Instant removal', 'Bulk processing', 'High resolution', 'API access'],
          price: 'Free tier + Paid',
          bestFor: 'Product photos',
          link: 'https://remove.bg'
        },
        {
          name: 'Photopea',
          description: 'Free online Photoshop alternative with AI',
          features: ['Layer editing', 'AI filters', 'PSD support', 'No download'],
          price: 'Free',
          bestFor: 'Advanced editing',
          link: 'https://photopea.com'
        }
      ]
    },
    {
      category: 'Content Writing & Captions',
      icon: <Type className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      tools: [
        {
          name: 'ChatGPT',
          description: 'AI assistant for scripts, captions, and ideas',
          features: ['Content generation', 'Brainstorming', 'Editing', 'Research'],
          price: 'Free + Paid',
          bestFor: 'Everything text',
          link: 'https://chat.openai.com'
        },
        {
          name: 'Claude AI',
          description: 'Advanced AI for long-form content and analysis',
          features: ['Long context', 'Research', 'Editing', 'Code generation'],
          price: 'Free + Paid',
          bestFor: 'Deep content work',
          link: 'https://claude.ai'
        },
        {
          name: 'Copy.ai',
          description: 'AI copywriting specifically for marketing',
          features: ['Templates', 'Social posts', 'Ad copy', 'Blog posts'],
          price: 'Free tier + Paid',
          bestFor: 'Marketing copy',
          link: 'https://copy.ai'
        },
        {
          name: 'Jasper AI',
          description: 'Professional AI writing assistant',
          features: ['Brand voice', 'SEO optimization', 'Templates', 'Team collaboration'],
          price: 'Paid ($49/mo)',
          bestFor: 'Professional content',
          link: 'https://jasper.ai'
        }
      ]
    },
    {
      category: 'Audio & Voice',
      icon: <Music className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      tools: [
        {
          name: 'ElevenLabs',
          description: 'Generate realistic AI voiceovers',
          features: ['Natural voices', 'Voice cloning', 'Multiple languages', 'Emotions'],
          price: 'Free tier + Paid',
          bestFor: 'Voiceovers',
          link: 'https://elevenlabs.io'
        },
        {
          name: 'Mubert',
          description: 'AI-generated royalty-free music',
          features: ['Custom music', 'Mood-based', 'Instant generation', 'Commercial use'],
          price: 'Free tier + Paid',
          bestFor: 'Background music',
          link: 'https://mubert.com'
        },
        {
          name: 'Adobe Podcast AI',
          description: 'Enhance audio quality with AI',
          features: ['Studio sound', 'Noise removal', 'Voice enhancement', 'Free'],
          price: 'Free',
          bestFor: 'Audio cleanup',
          link: 'https://podcast.adobe.com'
        },
        {
          name: 'Soundraw',
          description: 'Create custom AI music tracks',
          features: ['Customizable', 'Royalty-free', 'Easy editing', 'Multiple genres'],
          price: 'Free tier + Paid',
          bestFor: 'Custom music',
          link: 'https://soundraw.io'
        }
      ]
    },
    {
      category: 'Productivity & Planning',
      icon: <Code className="w-6 h-6" />,
      color: 'from-yellow-500 to-amber-500',
      tools: [
        {
          name: 'Notion AI',
          description: 'Smart workspace with AI assistant',
          features: ['Content calendar', 'Writing assistant', 'Summaries', 'Organization'],
          price: 'Free + Paid',
          bestFor: 'Planning & organization',
          link: 'https://notion.so'
        },
        {
          name: 'Zapier AI',
          description: 'Automate workflows between apps',
          features: ['No-code automation', 'AI assistance', '5000+ integrations', 'Scheduling'],
          price: 'Free tier + Paid',
          bestFor: 'Automation',
          link: 'https://zapier.com'
        },
        {
          name: 'Simplified',
          description: 'All-in-one content creation platform',
          features: ['Design', 'Video', 'Writing', 'Social scheduling'],
          price: 'Free + Paid',
          bestFor: 'All-in-one solution',
          link: 'https://simplified.com'
        },
        {
          name: 'Hootsuite AI',
          description: 'Social media management with AI',
          features: ['Post scheduling', 'Caption writing', 'Analytics', 'Best time to post'],
          price: 'Free tier + Paid',
          bestFor: 'Social scheduling',
          link: 'https://hootsuite.com'
        }
      ]
    }
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Zap className="w-8 h-8 text-yellow-500" />
          <h2 className="text-3xl font-bold text-gray-800">AI Tools Recommendations ⚡</h2>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-200">
          <div className="flex items-start space-x-3">
            <Sparkles className="w-6 h-6 text-purple-600 mt-1" />
            <div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">How to Use These Tools</h3>
              <p className="text-gray-700 mb-3">
                These AI tools are handpicked to help you create professional Instagram content without breaking the bank. Most have free tiers perfect for getting started!
              </p>
              <p className="text-sm text-gray-600">
                💡 <strong>Pro Tip:</strong> Start with free tools, master them, then upgrade as you grow. The best workflow combines 3-4 tools from different categories.
              </p>
            </div>
          </div>
        </div>

        {/* Tools Categories */}
        <div className="space-y-8">
          {aiTools.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border-2 border-gray-200">
              <div className="flex items-center space-x-3 mb-6">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{category.category}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.tools.map((tool, toolIndex) => (
                  <div
                    key={toolIndex}
                    className="bg-white rounded-lg p-5 border border-gray-200 hover:border-instagram-purple hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-lg font-bold text-gray-800">{tool.name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{tool.description}</p>
                      </div>
                      <a
                        href={tool.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-instagram-purple hover:text-instagram-pink transition-colors"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>

                    <div className="space-y-3 mt-4">
                      <div>
                        <p className="text-xs font-semibold text-gray-500 mb-2">Key Features:</p>
                        <div className="flex flex-wrap gap-2">
                          {tool.features.map((feature, featureIndex) => (
                            <span
                              key={featureIndex}
                              className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <div>
                          <p className="text-xs text-gray-500">Price</p>
                          <p className="text-sm font-semibold text-gray-800">{tool.price}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">Best For</p>
                          <p className="text-sm font-semibold text-gray-800">{tool.bestFor}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Recommended Workflow */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">🚀 Recommended Workflow</h3>
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">1</span>
                <div>
                  <p className="font-semibold text-gray-800">Ideation & Planning</p>
                  <p className="text-sm text-gray-600">Use ChatGPT/Claude for content ideas → Organize in Notion</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">2</span>
                <div>
                  <p className="font-semibold text-gray-800">Visual Creation</p>
                  <p className="text-sm text-gray-600">Design in Canva → Edit videos in CapCut → Add AI voiceovers with ElevenLabs</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">3</span>
                <div>
                  <p className="font-semibold text-gray-800">Caption & Hashtags</p>
                  <p className="text-sm text-gray-600">Generate engaging captions with ChatGPT → Add trending hashtags</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">4</span>
                <div>
                  <p className="font-semibold text-gray-800">Schedule & Post</p>
                  <p className="text-sm text-gray-600">Schedule posts with Hootsuite/Simplified → Engage with audience</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Budget-Friendly Starter Pack */}
        <div className="mt-6 bg-green-50 rounded-xl p-6 border-2 border-green-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">💰 100% Free Starter Pack</h3>
          <p className="text-gray-700 mb-4">Start with these completely free tools:</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">✅ ChatGPT</p>
              <p className="text-xs text-gray-600">Content & captions</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">✅ Canva Free</p>
              <p className="text-xs text-gray-600">Graphics & designs</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">✅ CapCut</p>
              <p className="text-xs text-gray-600">Video editing</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">✅ Adobe Podcast</p>
              <p className="text-xs text-gray-600">Audio enhancement</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">✅ Notion</p>
              <p className="text-xs text-gray-600">Organization</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-gray-800">✅ Photopea</p>
              <p className="text-xs text-gray-600">Photo editing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
