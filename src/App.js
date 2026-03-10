import Header from "./components/Header/Header"
import Home from "./pages/Home"
import Favorites from "./pages/Favorites"

import { Routes, Route } from "react-router-dom"

function App() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </div>
  )
}

export default App