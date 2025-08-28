
import './contact.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Contact from './components/Contact';
import Footer from './components/Footer'
function App() {
  return (
 <div>
  
  <Navbar/>
  <section id="Home"></section>
  <Hero/>
  <Products/>
  <section id="Products"></section>
  <About/>
  <section id="About"></section>
  <Contact/>
  <section id="Contact"></section>
  <Footer/>
 </div>
  );    
}

export default App;
