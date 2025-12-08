import React from 'react'

export type cardProps = {
    symbol: string,
    name: string,
    isShowing: boolean,
    id: number,
    onClick?: () => void,
    cardStyles:string
}

function Card({ symbol, isShowing, onClick,cardStyles }: cardProps) {
    return (
        <div
            onClick={onClick}
            className={`
                ${cardStyles} rounded-xl cursor-pointer select-none
                flex items-center justify-center text-4xl font-bold
                transition-all duration-500 transform
                shadow-lg shadow-black
                hover:scale-105 hover:shadow-purple-700/50
                ${isShowing 
                    ? "bg-gradient-to-br from-purple-600 via-blue-600 to-teal-500 text-white shadow-xl" 
                    : "bg-[#1a1a1a] border border-[#333] text-gray-500"}
            `}
        >
            {isShowing ? symbol : "?"}
        </div>
    )
}

export default Card
