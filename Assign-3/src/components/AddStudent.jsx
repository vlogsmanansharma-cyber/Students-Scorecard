import { useState } from "react"

function AddStudent({ students, setStudents }) {
  const [newStudent, setNewStudent] = useState({
    id: '',
    name: '',
    score: '',
  })

  const handleNameChange = (value, index) => {
    setNewStudent((s) => ({
      ...s,
      id: index + 1,
      name: value,
    }))
  }

  const handleScoreChange = (value) => {
    setNewStudent((s) => ({
      ...s,
      score: value,
    }))
  }

  const submitStudent = () => {
    if (!newStudent.name || newStudent.score === '') return

    setStudents((prev) => [...prev, newStudent])

    setNewStudent({
      id: '',
      name: '',
      score: '',
    })
  }

  return (
    <div className='w-full max-w-6xl rounded-[32px] border border-cherry-red-700 bg-black/80 shadow-[0_0_40px_rgba(220,20,60,0.08)]'>
      <div className='flex flex-col gap-4 border-b border-cherry-red-700 px-6 py-5 sm:flex-row sm:items-center sm:justify-between'>
        <div className='flex items-center gap-3 text-cherry-red-600'>
          <span className='inline-block h-3 w-3 rounded-full bg-cherry-red' />
          <h4 className='text-lg font-semibold'>Register Student</h4>
        </div>
        <span className='text-xs uppercase tracking-[0.3em] text-gray-400'>New entry</span>
      </div>

      <div className='flex flex-col gap-4 px-6 py-6 sm:flex-row'>
        <input
          type='text'
          placeholder='Student name'
          value={newStudent.name}
          onChange={(e) => handleNameChange(e.target.value, students.length)}
          className='flex-1 rounded-xl border border-[#256594] bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-[#00FFE0] focus:ring-2 focus:ring-[#00FFE0]/25'
        />
        <input
          type='text'
          placeholder='Score (0-100)'
          value={newStudent.score}
          onChange={(e) => handleScoreChange(e.target.value)}
          className='flex-1 rounded-xl border border-[#256594] bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-[#00FFE0] focus:ring-2 focus:ring-[#00FFE0]/25'
        />
        <button
          className='rounded-xl border border-[#256594] bg-[#0b1220] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-[#00FFE0] transition hover:bg-[#00FFE0]/10'
          onClick={submitStudent}
        >
          + Add
        </button>
      </div>
    </div>
  )
}

export default AddStudent;