import ChatInterface from './components/ChatInterface'
import Sidebar from './components/Sidebar'

function App() {
  return (
     <div className="mx-auto h-screen">
        <div className="flex bg-transparent shadow-sm  overflow-hidden">
          <Sidebar />
          <main className="flex-1 bg-white">
            <ChatInterface />
          </main>
        </div>
      </div>
  )
}

export default App
