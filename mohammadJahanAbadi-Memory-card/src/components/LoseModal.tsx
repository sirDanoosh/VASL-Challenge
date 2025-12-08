import React from 'react'
import { Link } from 'react-router-dom'

type propsType = {
    gameReset:()=>void
}

const LoseModal = ({gameReset}:propsType) => {
    return (
        <div className=' inset-0 absolute bg-black/70 z-50 flex flex-col items-center justify-center gap-6'>
            <h1 className=' text-9xl'>☹</h1>
            <h2 className=' text-3xl font-bold'>!!!!باختی که</h2>

            <div className=' flex gap-3 justify-center items-center'>
                <Link className='px-6 py-3 mb-8 rounded-xl bg-[#0f0f0f] border border-[#333] shadow-lg shadow-purple-900/40 text-2xl font-bold tracking-wide' to={'/'}>بازگشت به خانه</Link>
                <button
                    onClick={gameReset}
                    className='px-6 py-3 mb-8 rounded-xl bg-[#0f0f0f] border border-[#333] shadow-lg shadow-purple-900/40 text-2xl font-bold tracking-wide'
                >
                    تلاش مجدد
                </button>
            </div>

        </div>
    )
}

export default LoseModal