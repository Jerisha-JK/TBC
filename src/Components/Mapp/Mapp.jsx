import React from "react";
import "./Mapp.css";
import map from "../../assets/India_map.svg"
import { FaMapMarkerAlt } from "react-icons/fa";

const districts = [
  { name: "Chennai", top: "62%", left: "64%" },
  { name: "Coimbatore", top: "72%", left: "52%" },
  { name: "Madurai", top: "78%", left: "60%" },
  { name: "Salem", top: "66%", left: "58%" },
  { name: "Tirunelveli", top: "88%", left: "60%" },
  { name: "Kanyakumari", top: "94%", left: "58%" },
];

const IndiaMap = () => {
  return (
    <div className="map-wrapper">
      
      {/* India Map Image */}
      <img
        src= {map}
        alt="India Map"
        className="india-map"
      />

      {/* Tamil Nadu Highlight Overlay */}
      <div className="tamil-nadu-highlight"></div>

      {/* District Markers */}
      {districts.map((district, index) => (
        <div
          key={index}
          className="marker"
          style={{ top: district.top, left: district.left }}
        >
          <FaMapMarkerAlt />
          <span className="tooltip">{district.name}</span>
        </div>
      ))}
    </div>
  );
};

export default IndiaMap;