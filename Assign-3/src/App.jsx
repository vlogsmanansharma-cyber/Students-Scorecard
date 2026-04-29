import React, { useState } from 'react'
import Heading from './components/Heading'
import AddStudent from './components/AddStudent'
import StudentsSummary from './components/StudentsSummary'
import AllDetails from './components/AllDetails'

function App() {

  const initialStudents = [
    {id:1,name:"Aman",score:78},
    {id:2,name:"Alex",score:58},
    {id:3,name:"Joy",score:39}
  ]

  const [students,setStudents] = useState(initialStudents)

  const updateScore = (index,newScore)=>{
    const updated = students.map(s=>s.id === index+1 ? {...s,score:Number(newScore)}:s)

    setStudents(updated)
  }


 


  return (
    <div className='min-h-screen bg-black text-white px-4 py-10'>
      <div className='mx-auto flex max-w-6xl flex-col items-center gap-10'>
        <Heading />
        <AddStudent students={students} setStudents={setStudents} />
        <StudentsSummary />
        <AllDetails students={students} updateScore={updateScore} />
      </div>
    </div>
  )
}

export default App;