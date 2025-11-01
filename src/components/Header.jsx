import React from 'react'

const Header = ({ user, setUser }) => {
  const switchRole = () => {
    if (user.role === 'student') {
      setUser({ role: 'admin', name: 'Professor Admin' })
    } else {
      setUser({ role: 'student', name: 'John Student' })
    }
  }

  return (
    <header className="bg-white shadow-sm py-4 px-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          Assignment Dashboard
        </h1>
        
        <div className="flex items-center gap-4">
          <span className="text-gray-600">
            {user.name} ({user.role})
          </span>
          
          <button
            onClick={switchRole}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Switch to {user.role === 'student' ? 'Admin' : 'Student'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header