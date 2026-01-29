import { useState, useEffect } from 'react'
import { Leaf, Plus, Trash2, CheckCircle2, Circle } from 'lucide-react'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('ac-todos')
    return saved ? JSON.parse(saved) : [
      { id: 1, text: '撿樹枝', completed: true },
      { id: 2, text: '跟豆狸買東西', completed: false },
    ]
  })
  const [input, setInput] = useState('')

  useEffect(() => {
    localStorage.setItem('ac-todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    setTodos([...todos, { id: Date.now(), text: input, completed: false }])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 font-ac relative overflow-hidden">
      {/* Nook Phone Style Container */}
      <div className="bg-[#F2F4E6] w-full max-w-md rounded-[40px] shadow-2xl border-8 border-white p-6 relative z-10">
        
        {/* Header */}
        <div className="bg-ac-green text-white p-4 rounded-3xl mb-6 shadow-md flex items-center justify-center gap-3 transform -rotate-1">
          <Leaf className="w-8 h-8 fill-current" />
          <h1 className="text-2xl font-bold tracking-wider">島民代辦事項</h1>
        </div>

        {/* Input Area */}
        <form onSubmit={addTodo} className="mb-6 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="今天要忙什麼呢？"
            className="w-full bg-white rounded-full py-4 px-6 text-lg border-2 border-ac-green focus:outline-none focus:ring-4 focus:ring-ac-green/30 placeholder-ac-green/50 shadow-sm"
          />
          <button 
            type="submit"
            className="absolute right-2 top-2 bg-ac-green hover:bg-[#72C0A8] text-white p-2 rounded-full transition-all hover:scale-110"
          >
            <Plus className="w-6 h-6" />
          </button>
        </form>

        {/* List */}
        <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar px-1">
          {todos.length === 0 ? (
            <div className="text-center py-10 opacity-50">
              <p className="text-xl">太棒了！</p>
              <p>今天沒有工作要做～</p>
              <p className="text-4xl mt-4">🌴</p>
            </div>
          ) : (
            todos.map(todo => (
              <div 
                key={todo.id}
                className={`group flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border-2 border-[#E8E8E8] transition-all hover:shadow-md ${todo.completed ? 'opacity-60 bg-gray-50' : ''}`}
              >
                <button 
                  onClick={() => toggleTodo(todo.id)}
                  className={`flex-shrink-0 transition-colors ${todo.completed ? 'text-ac-green' : 'text-gray-300 hover:text-ac-green'}`}
                >
                  {todo.completed ? <CheckCircle2 className="w-7 h-7" /> : <Circle className="w-7 h-7" />}
                </button>
                
                <span className={`flex-grow text-lg truncate ${todo.completed ? 'line-through text-gray-400' : 'text-ac-brown'}`}>
                  {todo.text}
                </span>

                <button 
                  onClick={() => deleteTodo(todo.id)}
                  className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Bottom Bar Decoration */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-1/3 h-1.5 bg-gray-200 rounded-full"></div>
      </div>
    </div>
  )
}

export default App
