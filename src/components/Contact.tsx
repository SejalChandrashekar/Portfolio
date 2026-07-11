import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:sejalrao228@gmail.com" data-cursor="disable">
                sejalrao228@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+917666850097" data-cursor="disable">
                +91 76668 50097
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Resume</h4>
            <a
              href="/resume.pdf"
              download="Sejal_Chandrashekar_Rao_Resume.pdf"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Download Resume <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Sejal Chandrashekar Rao</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
