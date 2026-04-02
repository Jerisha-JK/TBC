import "./Network.css";
import networkImg from "../../../assets/hh.jpeg";
import { BsPeopleFill, BsGraphUpArrow, BsBriefcaseFill } from "react-icons/bs";

function Networking() {
  return (
    <section className="network-section" id="network">
      <div className="network-container">

        {/* LEFT IMAGE */}
        <div className="network-left">
          <img src={networkImg} alt="Networking Organization" /> 
          {/* <button className="network-btn">Join Our Network</button> */}
        </div>

        {/* RIGHT CONTENT */}
        <div className="network-right">
          <h2>Powerful Networking Organization</h2>

         

          <div className="network-points">

            <div className="network-card">
              <BsPeopleFill className="icon" />
              <div>
                <h4>Strong Business Community</h4>
                <p>Connect with verified and like-minded professionals.</p>
              </div>
            </div>

            <div className="network-card">
             <BsGraphUpArrow className="icon" />
<div>
  <h4>Lead Generation</h4>
  <p>Get high-quality business leads through trusted connections.</p>
</div>
            </div>

            <div className="network-card">
              <BsBriefcaseFill className="icon" />
              <div>
                <h4>Opportunities & Collaboration</h4>
                <p>Partner with members and expand your business reach.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Networking;