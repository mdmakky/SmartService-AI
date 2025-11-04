import React, { useState, useRef, useEffect } from 'react'
import { API_BASE } from '../App'

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { 
      from: 'bot', 
      text: 'Hi! 👋 I\'m your AI assistant. I can help you find trusted service providers. What service are you looking for?',
      suggestions: ['House Cleaning', 'Plumbing', 'Electrical Work', 'AC Repair']
    }
  ])
  const [text, setText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSuggestionClick = (suggestion) => {
    send(suggestion)
  }

  async function send(messageText = null) {
    const msg = messageText || text
    if (!msg) return

    // Add user message
    setMessages(m => [...m, { from: 'user', text: msg }])
    setText('')
    setIsTyping(true)

    try {
      // Call AI chatbot API
      const response = await fetch(`${API_BASE}/ai/chatbot/suggest?query=${encodeURIComponent(msg)}`)
      const data = await response.json()

      // Simulate typing delay
      setTimeout(() => {
        if (data.success && data.suggestions.length > 0) {
          const suggestion = data.suggestions[0]
          
          let botResponse = ''
          if (suggestion.message) {
            botResponse = suggestion.message
          } else {
            botResponse = `Great! I found ${suggestion.service} for you. ✅\n\n`
            if (suggestion.estimated_price) {
              botResponse += `💰 Estimated Price: ${suggestion.estimated_price}\n`
            }
            if (suggestion.popular_providers && suggestion.popular_providers.length > 0) {
              botResponse += `\n🏆 Top Providers:\n${suggestion.popular_providers.map(p => `• ${p}`).join('\n')}`
            }
            botResponse += `\n\nWould you like to see all available providers?`
          }

          setMessages(m => [
            ...m, 
            { 
              from: 'bot', 
              text: botResponse,
              suggestions: suggestion.popular_categories || ['View Providers', 'Another Service', 'Get Quote']
            }
          ])
        } else {
          setMessages(m => [
            ...m, 
            { 
              from: 'bot', 
              text: '🤔 I\'m not sure about that. Could you try asking about cleaning, plumbing, electrical work, or AC repair?',
              suggestions: ['House Cleaning', 'Plumbing', 'Electrical Work', 'AC Repair']
            }
          ])
        }
        setIsTyping(false)
      }, 800)
    } catch (error) {
      console.error('Chatbot error:', error)
      setTimeout(() => {
        setMessages(m => [
          ...m, 
          { 
            from: 'bot', 
            text: 'Sorry, I encountered an error. Please try again!',
            suggestions: ['House Cleaning', 'Plumbing', 'Electrical Work']
          }
        ])
        setIsTyping(false)
      }, 500)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-96 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold">AI Assistant</h3>
                <div className="flex items-center gap-1.5 text-xs opacity-90">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-300"></span>
                  </span>
                  <span>Online</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded p-1.5 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-4 bg-gray-50 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%]`}>
                  <div className={`rounded-lg px-4 py-2.5 ${
                    m.from === 'bot' 
                      ? 'bg-white text-gray-800 shadow-sm border border-gray-200' 
                      : 'bg-blue-600 text-white'
                  }`}>
                    <p className="text-sm whitespace-pre-line">{m.text}</p>
                  </div>
                  
                  {/* Suggestions */}
                  {m.from === 'bot' && m.suggestions && m.suggestions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.suggestions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="px-3 py-1 bg-white border border-gray-300 hover:border-blue-600 hover:bg-blue-50 text-gray-700 hover:text-blue-700 rounded-full text-xs font-medium transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white rounded-lg px-4 py-2.5 shadow-sm border border-gray-200">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex gap-2">
              <input 
                value={text} 
                onChange={e => setText(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && send()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-600 focus:ring-2 focus:ring-blue-100 text-sm"
              />
              <button 
                onClick={() => send()}
                disabled={!text}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Notification Badge */}
      {!isOpen && (
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-semibold">
          1
        </div>
      )}
    </div>
  )
}

