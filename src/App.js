import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Home from './pages/Home';
import {BrowserRouter} from 'react-router-dom';
import { Route,Routes } from 'react-router-dom';
import About from './pages/About';
import Signup from './pages/Signup';


function App() {
  return (
    <div className="App">
 
<BrowserRouter>
  <Routes>

    <Route path='/' element={<Home/>}/>
    <Route path='about' element={<About/>}/>
    <Route path='signup' element={<Signup/>}/>

  </Routes>
</BrowserRouter>
    </div>
  );
}

export default App;
