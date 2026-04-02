import "./Footer.css";
import {
  BsFacebook,
  BsLinkedin,
  BsGeoAltFill,
  BsTelephoneFill,
  BsEnvelopeFill,
} from "react-icons/bs";
import { RiTwitterXLine } from "react-icons/ri";
import { FiInstagram } from "react-icons/fi";
import { IoLogoYoutube } from "react-icons/io";

function Footer() {
  return (
    <footer className="footer">
  <div className="footer-container">

    {/* Column 1 (Logo + Contact merged) */}
    <div className="footer-col">
      <h2 className="footer-logo">Tamil Nadu Business Chambers</h2>
      <p>
        Empowering businesses through networking, collaboration, and growth
        opportunities across Tamil Nadu.
      </p>

      {/* CONTACT INSIDE COLUMN 1 */}
      <div className="footer-contact">
        <h4>Contact Us</h4>
        <p><BsGeoAltFill /> Tamil Nadu, India</p>
        <p><BsTelephoneFill /> +91 93842 23102</p>
        <p><BsEnvelopeFill /> tamilnadubusinesschambers@gmail.com</p>
      </div>
    </div>

    {/* Column 2 */}
    <div className="footer-col">
      <h4>Quick Links</h4>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/Franchise">Franchise</a></li>
        <li><a href="/regions">Regions</a></li>
        <li><a href="/faq">FAQs</a></li>
        <li><a href="/contact">Contact Us</a></li>
      </ul>
    </div>

   

    {/* Column 3 */}
    <div className="footer-col">
      <h4>Follow Us</h4>
      <div className="social-icons">
        <a href="https://www.facebook.com/share/1ChkAQRjHX/" target="_blank" rel="noopener noreferrer">
          <BsFacebook />
        </a>

        <a href="https://x.com/TBCIndiaBiz" target="_blank" rel="noopener noreferrer">
          <RiTwitterXLine />
        </a>

        <a href="https://www.linkedin.com/in/tamil-nadu-business-chambers" target="_blank" rel="noopener noreferrer">
          <BsLinkedin />
        </a>

        <a href="https://www.instagram.com/tamilnadu_business_chambers/" target="_blank" rel="noopener noreferrer">
          <FiInstagram />
        </a>

        <a href="https://www.youtube.com/channel/UCuCDowYeXqwWZVkjKWjjCZA" target="_blank" rel="noopener noreferrer">
          <IoLogoYoutube />
        </a>
      </div>
    </div>

     {/* Column 4 (LEGAL - replaced contact) */}
    <div className="footer-col">
      <h4>Legal</h4>
      <ul>
        <li><a href="/terms">Terms & Conditions</a></li>
        <li><a href="/privacy">Privacy Policy</a></li>
      </ul>
    </div>

  </div>

  {/* Bottom */}
  <div className="footer-bottom">
    <p>© 2026 Tamil Nadu Business Chambers. All rights reserved.</p>
  </div>
</footer>
  );
}

export default Footer;
