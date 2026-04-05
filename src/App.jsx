import Navbar from './Components/Fnav/Navbar'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from './Components/pages/Home'
import ContactPage from './Components/pages/ContactPage'
import About from './Components/pages/About'
import Service from './Components/pages/Service'
import Dropdown from './Components/Fdropdown/DropDown'

function App() {

  return (
       <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path='/drop' element={<Dropdown />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
