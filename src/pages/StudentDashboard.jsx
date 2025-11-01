import React, { useState } from 'react'
import AssignmentCard from '../components/AssignmentCard'
import ProgressBar from '../components/ProgressBar'
import { studentAssignments } from '../data/mockData'

const StudentDashboard = () => {
  const [assignments, setAssignments] = useState(studentAssignments)

  const handleSubmission = (assignmentId) => {
    setAssignments(assignments.map(assignment => 
      assignment.id === assignmentId 
        ? { 
            ...assignment, 
            status: 'submitted', 
            submittedAt: new Date().toLocaleDateString() 
          }
        : assignment
    ))
  }

  const completed = assignments.filter(a => a.status === 'submitted').length
  const total = assignments.length
  const progress = total > 0 ? (completed / total) * 100 : 0

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">My Assignments</h2>

      {/* Progress Section */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Overall Progress</span>
          <span className="font-semibold">
            {completed}/{total} completed ({Math.round(progress)}%)
          </span>
        </div>
        <ProgressBar progress={progress} />
      </div>

      {/* Assignments Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {assignments.map(assignment => (
          <AssignmentCard 
            key={assignment.id}
            assignment={assignment}
            onSubmission={handleSubmission}
          />
        ))}
      </div>
    </div>
  )
}

export default StudentDashboard