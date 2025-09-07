import { useState } from "react";
import "./Toggle.css";

function Toggle() {
  const [LightMode, setLightMode] = useState(false);

  const handleToggle = () => {
    setLightMode(!LightMode);
  };

  return (
        <div className={`main ${ LightMode? "dark" : "light"}`}>

      <button className="tog" onClick={handleToggle}>
        {LightMode ? "Light Mode" : "Dark Mode"}
      </button>

      <img
        className="img"
        src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/e/l/d/4-rm-227-skitter-light-grey-original-imah2gaphhenehca.jpeg?q=70"
        alt="Shoes"
      />
      <h3>
        KASTAVA <br />
        Ultra Comfort Cushioned Running Shoes For Women (Pink, 6)
      </h3>
      <div className="price">
        <h1>₹4,995</h1>
      </div>
      <button className="btn">Add To Cart</button>
    </div>
  );
}

export default Toggle;
