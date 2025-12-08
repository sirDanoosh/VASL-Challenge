import type { ReactElement } from "react"
import Home from "./components/Home"
import Game from "./components/game"



type routesType = {
    path:string,
    element:ReactElement
}

const routes : routesType[] = [
    {path:'/' , element:<Home/>},
    {path:'/game/:mode' , element:<Game/>},
]

export default routes