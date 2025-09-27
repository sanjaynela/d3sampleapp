import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const BarChart = () => {
  const ref = useRef();

  useEffect(() => {
    // Clear any existing content
    d3.select(ref.current).selectAll("*").remove();

    const data = [12, 5, 6, 7, 10, 3];
    const width = 300;
    const height = 150;
    
    const svg = d3.select(ref.current)
      .attr("width", width)
      .attr("height", height);

    svg.selectAll("rect")
      .data(data)
      .join("rect")
      .attr("x", (_, i) => i * 45)
      .attr("y", d => height - d * 10)
      .attr("width", 40)
      .attr("height", d => d * 10)
      .attr("fill", "steelblue")
      .attr("stroke", "#fff")
      .attr("stroke-width", 1);

    // Add labels
    svg.selectAll("text")
      .data(data)
      .join("text")
      .attr("x", (_, i) => i * 45 + 20)
      .attr("y", d => height - d * 10 - 5)
      .attr("text-anchor", "middle")
      .attr("font-size", "12px")
      .attr("fill", "#333")
      .text(d => d);

  }, []);

  return (
    <div className="chart-container">
      <h3>Bar Chart</h3>
      <svg ref={ref}></svg>
    </div>
  );
};

export default BarChart;
