import React, { useEffect, useState } from 'react'

const DollarConvertor = () => {
  const [inr,setINR]=useState(0);
  const [usd,setUSD]=useState(0);
  const handleINR=(e)=>{
    const value=e.target.value;
    setINR(value);
    setUSD(value===""?"":(Number(value)/92).toFixed(2))
  }
    const handleUSD=(e)=>{
    const value=(e.target.value);
    setUSD(value)
    setINR(value===""?"":(Number(value)*92).toFixed(2));
  }
  return (
    <div className='w-full flex justify-center p-10'>
    <div className='w-[650px] flex flex-col gap-6'>
      <h2 className='font-semibold text-2xl'>Rupee to Dollar Convertor</h2>
      <div className='flex gap-4'>
        <label htmlFor="inr">INR</label>
      <input type="number" placeholder='Enter In INR ' className='border-2 p-2 rounded-xl' value={inr} name="inr" onChange={(e)=>handleINR(e)}/>
        <label htmlFor="usd">USD</label>
      <input type="number" placeholder='Enter In USD' className='border-2 p-2 rounded-xl' value={usd} name='usd' onChange={(e)=>handleUSD(e)}/>
      </div>
    </div>
    </div>
  )
}

export default DollarConvertor
