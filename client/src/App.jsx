import { useState } from 'react'
import './App.css'
import EnquiryForm from './components/Enquiryform/EnquiryForm'

function App() {
 
  return (
    <>
    <div className='mt-8 grid grid-cols-[30%_70%] gap-10 '>
      <EnquiryForm/>
    </div>
    </>
  )
}

export default App
