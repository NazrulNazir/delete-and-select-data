import React from 'react'

const Contact = () => {

  const allNumber = [11, 20, 33, 40, 55, 60, 77, 80, 99, 100]

  console.log(allNumber);
  
  const addNum = allNumber.reduce((prev, current)=> (prev + current), 0)
  const delButton = allNumber.filter(num => num % 2 !== 0)

  return (
    <div className='min-h-[80vh] text-center mx-10'>
      <p className=''><span className='text-teal-500'>Add Number:</span> {addNum}</p>
      <p><span className='text-teal-500'>filter:</span> {delButton}</p>
      <div className='mt-10 text-black flex items-center justify-center gap-4'>
        <div className="One bg-primary flex-1 h-16">One</div>
        <div className="Two bg-secondary flex-1 h-16">Two</div>
        <div className="Three bg-success flex-1 h-16">Three</div>
        <div className="Four bg-accent flex-1 h-16">Four</div>
      </div>      
    </div>
  )
}

export default Contact