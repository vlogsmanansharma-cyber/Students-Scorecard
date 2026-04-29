import { useEffect, useState } from 'react'

function AllDetails({ students, updateScore }) {
  const [inputs, setInputs] = useState(students.map((s) => s.score))

  const handleChange = (index, value) => {
    const newInputs = [...inputs]
    newInputs[index] = value
    setInputs(newInputs)
  }

  useEffect(() => {
    setInputs(students.map((s) => s.score))
  }, [students])

  return (
    <div className='w-full max-w-6xl overflow-hidden rounded-[32px] border border-cherry-red-700 bg-black/80 shadow-[0_0_40px_rgba(220,20,60,0.08)]'>
      <div className='flex flex-col gap-3 border-b border-cherry-red-700 px-6 py-4 sm:flex-row sm:items-center sm:justify-between'>
        <span className='text-cherry-red-600 text-xs uppercase tracking-[0.2em]'>Student records</span>
        <span className='text-cherry-red-600 text-xs uppercase tracking-[0.2em]'>{students.length} entries</span>
      </div>

      <div className='overflow-x-auto'>
        <table className='w-full border-collapse text-sm'>
          <thead>
            <tr className='text-cherry-red-600'>
              <th className='text-left p-3 border-b border-cherry-red-700'>Name</th>
              <th className='text-left p-3 border-b border-cherry-red-700'>Score</th>
              <th className='text-left p-3 border-b border-cherry-red-700'>Status</th>
              <th className='text-left p-3 border-b border-cherry-red-700'>Update</th>
            </tr>
          </thead>

          <tbody>
            {students.map((item, index) => {
              return (
                <tr className='text-[#d1d5db] hover:bg-white/5' key={item.id}>
                  <td className='p-3'>{item.name}</td>
                  <td className='p-3'>{item.score}</td>
                  <td className='p-3'>
                    {item.score >= 40 ? (
                      <div className='flex items-center gap-1 w-24 rounded-full bg-green-950/40 px-2 py-1 text-sm text-green-300 border border-green-500'>
                        <span className='h-2.5 w-2.5 rounded-full bg-green-500' />
                        <span>Pass</span>
                      </div>
                    ) : (
                      <div className='flex items-center gap-1 w-24 rounded-full bg-red-950/40 px-2 py-1 text-sm text-red-300 border border-red-500'>
                        <span className='h-2.5 w-2.5 rounded-full bg-red-500' />
                        <span>Fail</span>
                      </div>
                    )}
                  </td>
                  <td className='p-3 flex flex-wrap gap-3 items-center'>
                    <input
                      type='text'
                      value={inputs[index]}
                      onChange={(e) => handleChange(index, e.target.value)}
                      className='w-20 rounded-lg border border-[#00FFE0]/20 bg-slate-900/80 px-2 py-2 text-sm text-white outline-none transition focus:border-[#00FFE0] focus:ring-2 focus:ring-[#00FFE0]/20'
                    />
                    <button
                      className='rounded-lg border border-[#256594] bg-slate-900/80 px-4 py-2 text-sm text-[#00FFE0] transition hover:bg-[#00FFE0]/10 hover:text-white'
                      onClick={() => updateScore(index, inputs[index])}
                    >
                      Save
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AllDetails;