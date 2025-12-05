import "./Contacts.css";
import { FaGithub, FaInstagram, FaTelegramPlane, FaEnvelope } from "react-icons/fa";

const Contacts = () => {
    return (
        <section id="contacts" className="contacts">
            <h2>Contact Me</h2>

            <div className="contacts-container">
                {/* Форма */}
                <form className="contact-form">
                    <input type="text" placeholder="Your Name" required />
                    <input type="email" placeholder="Your Email" required />
                    <textarea placeholder="Your Message" rows="5" required></textarea>
                    <button type="submit" className="btn primary">Send</button>
                </form>

                {/* Социальные сети */}
                <div className="contact-socials">
                    <h3>Or reach me via:</h3>
                    <div className="social-icons">
                        <a href="https://github.com/Guliza354" target="_blank" rel="noreferrer"><FaGithub /></a>
                        <a href="https://instagram.com/___u1an0vva_" target="_blank" rel="noreferrer"><FaInstagram /></a>
                        <a href="https://t.me/+996221217616" target="_blank" rel="noreferrer"><FaTelegramPlane /></a>
                        <a href="mailto:guliza.mukaramovva@icloud.com"><FaEnvelope /></a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contacts;
