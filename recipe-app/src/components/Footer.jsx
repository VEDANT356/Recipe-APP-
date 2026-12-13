import "./Footer.css";
import {
    FaInstagram,
    FaFacebook,
    FaTwitter,
    FaLinkedin
} from "react-icons/fa";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-brand">
                    <h2>Recipe<span>Book.</span></h2>
                    <p>
                        Discover delicious recipes and make every meal
                        special with RecipeBook.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <a href="#home">Home</a>
                    <a href="#recipes">Recipes</a>
                    <a href="#favorites">Favorites</a>
                </div>

                <div className="footer-links">
                    <h3>Contact Info</h3>
                    <p>📍 Mumbai, India</p>
                    <a href="tel:+919819411512">
                        📞 +91 9819411512
                    </a>
                    <a href="mailto:vedantkotkar2607@gmail.com">
                        ✉  vedantkotkar2607@gmail.com
                    </a>
                </div>

                <div className="footer-col">
                    <h3>Follow Us</h3>
                    <div className="social-links">
                        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram />
                        </a>
                        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook />
                        </a>
                        <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter />
                        </a>
                        <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin />
                        </a>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 RecipeApp. All rights reserved.</p>
                <p>Designed & Developed by Vedant Kotkar</p>
            </div>
        </footer>
    );
}

export default Footer;
