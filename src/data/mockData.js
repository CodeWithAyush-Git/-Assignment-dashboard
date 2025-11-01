export const studentAssignments = [
  {
    id: 1,
    title: "React Components",
    description: "Create reusable React components",
    dueDate: "2024-12-15",
    driveLink: "https://drive.google.com/file/1",
    status: "not submitted",
    submittedAt: null
  },
  {
    id: 2,
    title: "API Integration",
    description: "Connect to external API and display data",
    dueDate: "2024-12-20",
    driveLink: "https://drive.google.com/file/2",
    status: "submitted",
    submittedAt: "2024-12-10"
  },
  {
    id: 3,
    title: "Dashboard Design",
    description: "Design responsive dashboard with Tailwind",
    dueDate: "2024-12-25",
    driveLink: "https://drive.google.com/file/3",
    status: "not submitted",
    submittedAt: null
  }
]

export const adminAssignments = [
  {
    id: 1,
    title: "React Components",
    description: "Create reusable React components",
    dueDate: "2024-12-15",
    driveLink: "https://drive.google.com/file/1",
    submissions: [
      { studentName: 'Student 1', status: 'submitted' },
      { studentName: 'Student 2', status: 'not submitted' },
      { studentName: 'Student 3', status: 'submitted' },
      { studentName: 'Student 4', status: 'not submitted' },
      { studentName: 'Student 5', status: 'submitted' }
    ]
  }
]