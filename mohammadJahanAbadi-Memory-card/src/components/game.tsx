import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import data, { type DataType } from '../datas'
import Card from './Card'
import { useGameContext } from '../context/gameContext'
import LoseModal from './LoseModal'
import WinModal from './WinModal'

const Game = () => {

    // States


    const [datas, setDatas] = useState<DataType[] | undefined>()
    const [gameScore, setGameScore] = useState<number>(0)
    const [cardsGridStyles, setCardsGridStyles] = useState<string>('')
    const [cardStyles, setCardStyles] = useState<string>('')
    const [chosedData, setChosedData] = useState<DataType[]>([])
    const [startTimer, setStartTimer] = useState<number>(3)
    const [gameTimer, setGameTimer] = useState<number>(60)
    const [showStartTimer, setShowStartTimer] = useState<boolean>(true)
    const [showWinModal, setShowWinModal] = useState<boolean>(false)
    const [showLoseModal, setShowLoseModal] = useState<boolean>(false)

    // Score global
    const { score, setScore } = useGameContext()






    // Access game mode from url
    const params = useParams()


    //Time format
    const minutes = Math.floor(gameTimer / 60)
    const seconds = gameTimer % 60

    // Shuffle card
    function sortChange(arr: DataType[]) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    // Game setup
    useEffect(() => {

        const mode = params.mode

        if (!mode) return

        // Grid size + time by mode

        if (mode === '4X4') {
            setCardsGridStyles('grid grid-cols-4 gap-4')
            setCardStyles('w-24 h-32')
            setGameTimer(60)
        } else if (mode === '6X6') {
            setCardsGridStyles('grid grid-cols-8 gap-3')
            setCardStyles('w-20 h-28')
            setGameTimer(120)
        } else if (mode === '8X8') {
            setCardsGridStyles('grid grid-cols-8 gap-2')
            setCardStyles('w-14 h-20')
            setGameTimer(300)
        }

        // Load & shuffle cards
        const chosedModeData = data[mode as keyof typeof data]
        setDatas(sortChange(chosedModeData))


    }, [])

    // Start countdown 
    useEffect(() => {
        if (startTimer === 0) {
            setShowStartTimer(false);

            return;
        }

        const timer = setTimeout(() => {
            setStartTimer(prev => prev - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [startTimer]);

    // Game timer

    useEffect(() => {
        if (showStartTimer) return;
        if (showWinModal) return;
        if (gameTimer === 0) {
            setShowLoseModal(true)
            return;
        }


        const timer = setTimeout(() => {
            setGameTimer(prev => prev - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [showStartTimer, gameTimer])

    // Win checker 
    useEffect(() => {
        if (!datas) return;
        if (gameScore === datas.length) {
            setShowWinModal(true);
            setScore(prev => prev + gameScore);
        }
    }, [gameScore, datas, setScore]);



    // Card click handler
    const ClickHandler = (selected: DataType) => {

        //If card is showing return
        if (selected.isShowing) return;

        // Set card showing true
        setDatas(prev => prev?.map(item => item.id === selected.id ? { ...item, isShowing: true } : item))

        // Check chosed cards
        setChosedData(prev => {
            const chosedDatas = [...prev, selected]

            if (chosedDatas.length === 2) {
                if (chosedDatas[0].name === chosedDatas[1].name) {
                    setGameScore(s => s + 1)
                    return []
                } else {
                    setTimeout(() => {
                        setDatas(prevData =>
                            prevData?.map(item =>
                                chosedDatas.some(c => c.id === item.id)
                                    ? { ...item, isShowing: false }
                                    : item
                            )
                        )
                    }, 1000)

                    return []
                }
            }

            return chosedDatas
        })

    }

    // Reset game
    const gameReset = () => {

        // Reset states
        setDatas([])
        setGameScore(0)
        setChosedData([])
        setStartTimer(3)

        const mode = params.mode

        if (!mode) return

        // Reset timer by mode
        if (mode === '4X4') {
            setGameTimer(60)
        } else if (mode === '6X6') {
            setGameTimer(120)
        } else if (mode === '8X8') {
            setGameTimer(300)
        }

        // Reset UI
        setShowStartTimer(true)
        setShowLoseModal(false)
        setShowWinModal(false)

        // Reload shuffled cards
        const chosedModeData = data[mode as keyof typeof data]
        setDatas(sortChange(chosedModeData))

    }




    return (
        <div className="min-h-screen bg-[#0f0f0f] text-white flex flex-row-reverse items-center justify-center gap-16">

            {/* Start Countdown Overlay */}

            {showStartTimer && <div className=' inset-0 absolute bg-black/60 z-50 flex items-center justify-center'><h3 className=' font-extrabold text-9xl'>{startTimer}</h3></div>}

            {/* Score & Time Box */}
            <div className="px-6 py-3 mb-8 rounded-xl bg-[#1a1a1a] border border-[#333] shadow-lg shadow-purple-900/40 text-2xl font-bold tracking-wide flex flex-col gap-14 p-12 items-end min-w-[250px]">

                <h2 className=' text-sm md:text-2xl'>امتیاز شما : <span className="text-purple-400">{gameScore}</span></h2>
                <h2 className=' text-sm md:text-2xl'>زمان شما = <span className="text-purple-400">{minutes}:{seconds}</span></h2>


            </div>

            {/* Cards Grid */}
            <div className={`${cardsGridStyles} place-items-center w-fit max-w-[1000px]`}>


                {datas?.map(item => {
                    return <Card
                        {...item}
                        cardStyles={cardStyles}
                        onClick={() => ClickHandler(item)} />
                })}

            </div>

            {/* Lose Modal */}
            {showLoseModal && <LoseModal gameReset={gameReset}/>}

            {/* Win Modal */}
            {showWinModal && <WinModal gameReset={gameReset} gameScore={gameScore} score={score}/>}

        </div>
    )
}

export default Game