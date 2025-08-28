import hero from "./hero.css"
function Hero(){
    return (
        <section id = "hero-img" style={{ textAlign: "center", padding: "20px"}}>
      <div id = "hero-text">
      <h1>Wholesale Dealer of Biological Kits</h1>
      <p>Supplying reliable biological kits to research labs and hospitals.</p>
       <a href="#Products" id= "product-btn">Products</a>
   </div>
   
    </section>
    );
}
export default Hero;