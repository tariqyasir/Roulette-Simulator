import React, { useState, useEffect, ReactElement } from "react";
import "./Carousel.css";
import { interval } from "d3";

interface ICarouselProps {
  children: ReactElement[];
  interval: number;
}

const Carousel: React.FC<ICarouselProps> = ({ children, interval }) => {
  const [counter, setCounter] = useState<number>(1);
  const [pause, setPause] = useState<boolean>(false);
  const content = children;

  const handleNext = () => {
    if (counter !== content.length) {
      setCounter(counter + 1);
    } else {
      setCounter(1);
    }
  };

  const handlePre = () => {
    if (counter !== 1) {
      setCounter(counter - 1);
    } else {
      setCounter(content.length);
    }
  };

  const handlePage = (page: number) => {
    setCounter(page);
  };

  const handleMouse = () => {
    setPause(!pause);
  };

  useEffect(() => {
    const intervalID = setInterval(() => {
      if (!pause) {
        handleNext();
      } else {
        clearInterval(intervalID);
      }
    }, interval);
    return () => clearInterval(intervalID);
  });

  return (
    <div className="carousel">
      <div
        className="slide"
        onMouseEnter={handleMouse}
        onMouseLeave={handleMouse}
      >
        {content.map((item, index) => (
          <div
            className={counter - 1 === index ? "show" : "not-show"}
            key={index}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
