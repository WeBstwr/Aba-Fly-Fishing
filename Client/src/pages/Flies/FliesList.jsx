import Fly from "./Fly";
import "./flies.css";

const FliesList = ({ fliesData, handleClick }) => {
  return (
    <div className="flies-container">
      {fliesData.map((fly) => (
        <Fly key={fly.id} fly={fly} handleClick={() => handleClick(fly)} />
      ))}
    </div>
  );
};

export default FliesList;
