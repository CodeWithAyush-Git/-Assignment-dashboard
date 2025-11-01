import React, { useState } from 'react'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Header from './components/Header'
import './index.css'
import './App.css'

function App() {
  const [user, setUser] = useState({ 
    role: 'student', 
    name: 'John Student' 
  })

  return (
    <div className="min-h-screen bg-gray-100">
      <Header user={user} setUser={setUser} />
      
      <div className="container mx-auto px-4 py-8">
        {user.role === 'student' ? 
          <StudentDashboard /> : 
          <AdminDashboard />
        }
      </div>
    </div>
  )
}

export default App