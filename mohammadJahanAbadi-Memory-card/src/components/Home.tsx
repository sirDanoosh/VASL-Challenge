import React from 'react'
import { useGameContext } from '../context/gameContext'
import { Link } from 'react-router-dom'


const Home = () => {

    const { score } = useGameContext()

    return (
        <>
            <div className='min-h-screen bg-[#0f0f0f] text-white'>
                <div className='flex flex-col items-center my-auto h-full py-10 gap-7'>


                    <h1 className=' text-xl md:text-6xl font-extrabold'>Memory Card Game 🎮</h1>

                    <div className="px-6 py-3 mb-8 rounded-xl bg-[#1a1a1a] border border-[#333] shadow-lg shadow-purple-900/40 text-2xl font-bold tracking-wide">
                        <h2 className=' text-sm md:text-2xl'>امتیاز شما تا الان : <span className="text-purple-400">{score}</span></h2>

                    </div>

                    

                    <div className=' w-[60%] px-6 py-3 mb-8 rounded-xl bg-[#1a1a1a] border border-[#333] shadow-lg shadow-purple-900/40 text-2xl font-bold tracking-wide'>
                        <div className='flex flex-col w-full items-center justify-center gap-6'>
                            <h2 className=' text-sm md:text-2xl'>شروع بازی جدید  </h2>
                            <div className=' flex items-center justify-center gap-10'>

                                <Link className='px-6 py-3 mb-8 rounded-xl bg-[#0f0f0f] border border-[#333] shadow-lg shadow-purple-900/40 text-2xl font-bold tracking-wide' to={'/game/4X4'}>4*4</Link>
                                <Link className='px-6 py-3 mb-8 rounded-xl bg-[#0f0f0f] border border-[#333] shadow-lg shadow-purple-900/40 text-2xl font-bold tracking-wide' to={'/game/6X6'}>6*6</Link>
                                <Link className='px-6 py-3 mb-8 rounded-xl bg-[#0f0f0f] border border-[#333] shadow-lg shadow-purple-900/40 text-2xl font-bold tracking-wide' to={'/game/8X8'}>8*8</Link>

                            </div>
                        </div>
                    </div>



                </div>
            </div>

        </>
    )
}

export default Home