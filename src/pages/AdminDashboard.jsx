import React, { useState } from 'react'
import AssignmentForm from '../components/AssignmentForm'
import ProgressBar from '../components/ProgressBar'
import { adminAssignments } from '../data/mockData'

const AdminDashboard = () => {
  const [assignments, setAssignments] = useState(adminAssignments)
  const [showForm, setShowForm] = useState(false)

  const addAssignment = (newAssignment) => {
    const assignment = {
      ...newAssignment,
      id: Date.now(),
      submissions: [
        { studentName: 'Student 1', status: 'not submitted' },
        { studentName: 'Student 2', status: 'not submitted' },
        { studentName: 'Student 3', status: 'not submitted' },
        { studentName: 'Student 4', status: 'not submitted' },
        { studentName: 'Student 5', status: 'not submitted' }
      ]
    }
    setAssignments([...assignments, assignment])
    setShowForm(false)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Manage Assignments</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          + Create Assignment
        </button>
      </div>

      {showForm && (
        <AssignmentForm 
          onSubmit={addAssignment}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="grid gap-6">
        {assignments.map(assignment => {
          const submitted = assignment.submissions.filter(s => s.status === 'submitted').length
          const total = assignment.submissions.length
          const progress = total > 0 ? (submitted / total) * 100 : 0

          return (
            <div key={assignment.id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{assignment.title}</h3>
                  <p className="text-gray-600 mt-1">{assignment.description}</p>
                  <a href={assignment.driveLink} className="text-blue-500 hover:underline">
                    Drive Link
                  </a>
                </div>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded">
                  Due: {assignment.dueDate}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span>Submissions: {submitted}/{total}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <ProgressBar progress={progress} />
              </div>

              {/* Student Status */}
              <div className="grid grid-cols-5 gap-2">
                {assignment.submissions.map((submission, index) => (
                  <div key={index} className="text-center p-2 bg-gray-50 rounded">
                    <div className="font-medium text-sm">{submission.studentName}</div>
                    <div className={`text-xs ${
                      submission.status === 'submitted' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {submission.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AdminDashboard