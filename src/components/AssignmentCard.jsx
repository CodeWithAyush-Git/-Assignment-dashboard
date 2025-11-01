import React, { useState } from 'react'

const AssignmentCard = ({ assignment, onSubmission }) => {
  const [showConfirm, setShowConfirm] = useState(false)

  const handleConfirm = () => {
    onSubmission(assignment.id)
    setShowConfirm(false)
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold">{assignment.title}</h3>
        <span className={`px-3 py-1 rounded text-sm ${
          assignment.status === 'submitted' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          {assignment.status}
        </span>
      </div>

      <p className="text-gray-600 mb-4">{assignment.description}</p>

      <div className="text-sm text-gray-500 mb-4">
        <div><strong>Due:</strong> {assignment.dueDate}</div>
        {assignment.submittedAt && (
          <div><strong>Submitted:</strong> {assignment.submittedAt}</div>
        )}
      </div>

      <a 
        href={assignment.driveLink} 
        className="text-blue-500 hover:underline block mb-4"
        target="_blank"
      >
        View Assignment File
      </a>

      {assignment.status !== 'submitted' && (
        <div>
          {!showConfirm ? (
            <button
              onClick={() => setShowConfirm(true)}
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Confirm Submission
            </button>
          ) : (
            <div className="space-y-3">
              <p className="text-center text-gray-600">
                Did you submit this assignment?
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleConfirm}
                  className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600"
                >
                  Yes, I Submitted
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 bg-gray-500 text-white py-2 rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default AssignmentCard