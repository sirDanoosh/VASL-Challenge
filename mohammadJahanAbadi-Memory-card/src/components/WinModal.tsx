import React from 'react'
import { Link } from 'react-router-dom'

type propsType = {
    gameReset: () => void,
    gameScore: number,
    score: number
}

const WinModal = ({ gameReset, gameScore, score }: propsType) => {
    return (
        <div className=' inset-0 absolute bg-black/70 z-50 flex flex-col items-center justify-center gap-6'>
            <h1 className=' text-9xl'>🎉</h1>
            <h2 className=' text-3xl font-bold'>افرین بردی</h2>
            <div className='px-6 py-3 mb-8 rounded-xl bg-[#0f0f0f] border border-[#333] shadow-lg shadow-purple-900/40 text-2xl font-bold tracking-wide'>
                <h1>امتیاز به دست اومده از این مرحله : {gameScore}</h1>
                <h1>امتیاز کلی شما : {score}</h1>
            </div>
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

export default WinModal