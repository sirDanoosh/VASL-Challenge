import { useRoutes } from "react-router-dom"
import routes from "./Routes"
import GameContextProvider from "./context/gameContext"


function App() {


  const router = useRoutes(routes)
 

  return (
    <>
      <GameContextProvider>
        {router}
      </GameContextProvider>
    </>
  )
}

export default App
