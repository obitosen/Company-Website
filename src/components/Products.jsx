import React from 'react';
import './product.css';
function Products (){
    return (
        <section id= "Products" className="product-h2">
            <h2>Our Products</h2>
            <div className ="product-grid">
                <div className="product-card">
                    <img src="akram-huseyn-fKC9eWRnlGY-unsplash.jpg"></img>
                    <h3> Test Tubes</h3>
                    <p>High Quality lab testing tubes for accurate results.</p>
                </div>
                <div className="product-card">
                    <img src="vecteezy_senior-woman-keeps-thermometer_26304924.jpg"></img>
                    <h3>Diagnostic Kits</h3>
                    <p>Reliable fever detection kits trusted by professionals.</p>
                </div>
                
                <div className="product-card">
                    <img src='national-cancer-institute-XknuBmnjbKg-unsplash.jpg'></img>
                    <h3>Fever Testing Kits</h3>
                    <p>Comprehensive diagnostic kits for various medical needs.</p>
                </div>
            </div>
          </section>
         
          
    );
}
export default Products;