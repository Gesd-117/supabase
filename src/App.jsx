import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./components/header/Header"
import Inicio from "./pages/Inicio"
import Tienda from "./pages/Tienda"
import Singlepage from "./pages/Singlepage"


const App = () => {

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/inicio" element={<Inicio />} />
          <Route path="/productos/:tipo/:id/:titulo" element={<Tienda />} />
          <Route path="/singlepage" element={<Singlepage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App