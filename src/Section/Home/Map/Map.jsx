import "./Map.css";
import map from "../../../assets/map1.png"

function MapSection() {
  return (
    <section className="map-section" id ="map">

      <div className="map-header">
        <h2>Our Business Presence</h2>
        <p>
          We are expanding across key business locations in Tamil Nadu.
        </p>
      </div>

      <div className="map-wrapper">
        <img src= {map} alt="" />
      </div>

    </section>
  );
}

export default MapSection;