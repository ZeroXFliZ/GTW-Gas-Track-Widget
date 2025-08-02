import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";


const url =import.meta.env.VITE_URL;
const App = () => {
  const [gas, setGas] = useState({});

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await axios.get(url);
        setGas(data.data.result);
        console.log(data.data.result);
      } catch (error) {
        console.error("Error fetching gas data:", error);
      }
    };

    getData();
    const interval = setInterval(getData, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="container app-container">
        <div className="border-wrapper">
          <svg className="animated-border" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="100%" height="100%" />
          </svg>
          <div className="main">
            <div>
              <h2>Slow Fees</h2>
              <p>{gas.SafeGasPrice || "Loading..."}</p>
            </div>
            <div>
              <h2>Average Fees</h2>
              <p>{gas.ProposeGasPrice || "Loading..."}</p>
            </div>
            <div>
              <h2>Fast Fees</h2>
              <p>{gas.FastGasPrice || "Loading..."}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
