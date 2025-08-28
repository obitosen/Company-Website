import React, {useState} from 'react';
import Products from './Products';
import About from './About';
import Contact from './Contact';

import './navbar.css'
function Navbar (){
    return (
        <nav id= "navbar">
             <h2 id='navbar-logo'>BioKits</h2>
            <ul id ="nav-links">
                 <li><a href="#Home">Home</a></li>
                <li><a href="#Products">Products</a></li>
                <li><a href="#About">About</a></li>
                <li><a href="#Contact">Contact</a></li>
           </ul>
        </nav>
    );
}
export default Navbar;