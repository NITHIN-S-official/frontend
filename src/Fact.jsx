import React, { useState, useEffect } from "react";

function Fact() {
  const [fact, setFact] = useState({ text: "Loading fact..." });

  // 1. Define the fetch logic as a standalone function
  async function fetchdata() {
    try {
      const data = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random");
      const response = await data.json();
      console.log(response);
      
      // Store the full object in state
      setFact(response); 
    } catch (error) {
      console.error("Error fetching data:", error);
      setFact({ text: "Failed to load fact." });
    }
  }

  // 2. Call fetchdata once when the component first mounts
  useEffect(() => {
    fetchdata();
  }, []);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Random Fact</h2>
      <p>{fact.text}</p>
      
      {/* 3. Attach fetchdata directly to the button's onClick event */}
      <button onClick={fetchdata} style={{ padding: "8px 16px", cursor: "pointer" }}>
        Get New Fact
      </button>
    </div>
  );
}

export default Fact;