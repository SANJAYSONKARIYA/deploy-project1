import logo from './logo.svg';
import './App.css';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import NavBar from './NavBar';
import {Routes, Route, Link} from 'react-router';


function App() {
  return (
    <div className="App">
      <h1>This is my deployment trial project.</h1>
      <NavBar />
      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
    </div>
  );
}

export default App;
