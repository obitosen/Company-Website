import React from 'react';
import '../contact.css';
function Contact(){
    return (
        <section style={{ textAlign: "center", marginTop: "10px"}} id = "Contact">
             <h2>Contact Us</h2>
           <div id = "contact-container">
            <div id = "contact-info">
           
            <ul class= "contact-list">
                <li>📍 Location: Madurai, Tamil Nadu </li>
                <li>📞 Phone: +91 98765 43210</li> 
                <li>💬 WhatsApp: Chat Now</li>
                <li>✉️ Email: info@krishbiologicals.com</li>
            </ul>
            
            </div>
                <div id = "contact-form">
                <form>
                <input type="text" placeholder="Your Name" /><br/>
                <input type="email" placeholder="Your Email" /><br/>
                <textarea placeholder="Your Message"></textarea><br/>
                <button type="submit" id= "submit-btn">Send</button>
            </form>
            </div>
</div>
        </section>
   );
}
export default Contact;