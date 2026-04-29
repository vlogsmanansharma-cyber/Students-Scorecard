

function StudentsSummary() {
  return (
    <div className='w-full max-w-6xl overflow-hidden rounded-[32px] border border-cherry-red-700 bg-black/80 shadow-[0_0_40px_rgba(220,20,60,0.08)]'>
      <div className='grid gap-3 p-4 sm:grid-cols-3'>
        <div className='flex flex-col rounded-2xl border border-cherry-red-700 p-5 text-white transition hover:bg-cherry-red/10'>
          <span className='text-sm text-cherry-red-600'>TOTAL</span>
          <span className='mt-3 text-5xl font-bold text-cherry-red'>4</span>
        </div>
        <div className='flex flex-col rounded-2xl border border-cherry-red-700 p-5 text-white transition hover:bg-cherry-red/10'>
          <span className='text-sm text-cherry-red-600'>PASSED</span>
          <span className='mt-3 text-5xl font-bold text-cherry-red'>4</span>
        </div>
        <div className='flex flex-col rounded-2xl border border-cherry-red-700 p-5 text-white transition hover:bg-cherry-red/10'>
          <span className='text-sm text-cherry-red-600'>AVG SCORE</span>
          <span className='mt-3 text-5xl font-bold text-cherry-red'>4</span>
        </div>
      </div>
    </div>
  )
}

export default StudentsSummary;