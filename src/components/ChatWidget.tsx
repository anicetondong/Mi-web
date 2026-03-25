import { useState, useRef, useEffect } from 'react'
import { FaComments, FaTimes, FaPaperPlane } from 'react-icons/fa'
import { ChatMessage } from '../types'

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { text: '¡Hola! 👋 Bienvenido a Tabernáculo Malaquías 4. ¿Cómo podemos ayudarte?', type: 'bot' },
  ])
  const [input, setInput] = useState('')
  const messagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = () => {
    const text = input.trim()
    if (!text) return
    setMessages(prev => [...prev, { text, type: 'user' }])
    setInput('')
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { text: 'Gracias por tu pregunta. Un miembro del equipo te responderá pronto.', type: 'bot' },
      ])
    }, 500)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div id="chat-widget" className="chat-widget">
      <button className="chat-toggle" aria-label="Abrir chat" onClick={() => setOpen(prev => !prev)}>
        <FaComments size={22} />
      </button>

      {open && (
        <div className="chat-window" style={{ display: 'flex' }}>
          <div className="chat-header">
            <h3><FaComments style={{ marginRight: 8 }} />Chat en Vivo</h3>
            <button className="chat-close" onClick={() => setOpen(false)}>
              <FaTimes />
            </button>
          </div>

          <div className="chat-messages" ref={messagesRef}>
            {messages.map((msg, i) => (
              <div key={i} className={`chat-message ${msg.type}`}>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              placeholder="Escribe tu pregunta..."
              className="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              type="button"
              className="chat-send"
              disabled={!input.trim()}
              onClick={sendMessage}
            >
              <FaPaperPlane style={{ marginRight: 6 }} />Enviar
            </button>
          </div>

          <p style={{ fontSize: '0.8rem', color: '#999', textAlign: 'center', padding: '10px' }}>
            <em>Disponible: Lunes-Viernes 9:00-18:00</em>
          </p>
        </div>
      )}
    </div>
  )
}
