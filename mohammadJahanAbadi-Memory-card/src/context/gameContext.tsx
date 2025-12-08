import React, { createContext, useContext, useState, type ReactNode, type SetStateAction } from "react";


type conetxtTypes = {
    score: number,
    setScore: React.Dispatch<SetStateAction<number>>
}


const GameContext = createContext<conetxtTypes | undefined>(undefined)


const GameContextProvider = ({ children }: { children: ReactNode }) => {

    const [score, setScore] = useState<number>(0)

    return (
        <GameContext.Provider value={{ score, setScore }}>
            {children}
        </GameContext.Provider>
    )

}

export const useGameContext = () => {
    const context = useContext(GameContext)

    if (!context) {
        throw new Error("useGameContext must be used inside GameContextProvider")
    }

    return context
}


export default GameContextProvider