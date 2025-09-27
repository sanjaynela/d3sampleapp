import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import * as d3 from "d3";
import "./ChartPage.css";

const BarChartPage = () => {
  const ref = useRef();

  useEffect(() => {
    // Clear any existing content
    d3.select(ref.current).selectAll("*").remove();

    const data = [12, 5, 6, 7, 10, 3];
    const width = 600;
    const height = 300;
    
    const svg = d3.select(ref.current)
      .attr("width", width)
      .attr("height", height);

    // Add title
    svg.append("text")
      .attr("x", width / 2)
      .attr("y", 30)
      .attr("text-anchor", "middle")
      .attr("font-size", "18px")
      .attr("font-weight", "bold")
      .attr("fill", "#333")
      .text("Sales Data by Month");

    svg.selectAll("rect")
      .data(data)
      .join("rect")
      .attr("x", (_, i) => i * 90 + 50)
      .attr("y", d => height - 80 - d * 15)
      .attr("width", 70)
      .attr("height", d => d * 15)
      .attr("fill", "steelblue")
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .attr("rx", 4)
      .on("mouseover", function(event, d) {
        d3.select(this)
          .attr("fill", "orange")
          .attr("stroke-width", 3);
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .attr("fill", "steelblue")
          .attr("stroke-width", 2);
      });

    // Add labels on bars
    svg.selectAll("text.bar-label")
      .data(data)
      .join("text")
      .attr("class", "bar-label")
      .attr("x", (_, i) => i * 90 + 85)
      .attr("y", d => height - 80 - d * 15 - 5)
      .attr("text-anchor", "middle")
      .attr("font-size", "14px")
      .attr("font-weight", "bold")
      .attr("fill", "#333")
      .text(d => d);

    // Add month labels
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    svg.selectAll("text.month-label")
      .data(months)
      .join("text")
      .attr("class", "month-label")
      .attr("x", (_, i) => i * 90 + 85)
      .attr("y", height - 20)
      .attr("text-anchor", "middle")
      .attr("font-size", "12px")
      .attr("fill", "#666")
      .text(d => d);

    // Add Y-axis
    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data)])
      .range([height - 80, 50]);

    const yAxis = d3.axisLeft(yScale);
    svg.append("g")
      .attr("transform", "translate(50, 0)")
      .call(yAxis);

    // Add axis labels
    svg.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", 0 - 20)
      .attr("x", 0 - (height / 2))
      .attr("dy", "1em")
      .style("text-anchor", "middle")
      .style("font-size", "14px")
      .style("fill", "#666")
      .text("Sales (units)");

  }, []);

  return (
    <div className="chart-page">
      <div className="chart-header">
        <Link to="/" className="back-button">← Back to Dashboard</Link>
        <h1>Bar Chart - Sales Data</h1>
        <p>Interactive bar chart showing monthly sales data with hover effects</p>
      </div>
      
      <div className="chart-container-large">
        <svg ref={ref}></svg>
      </div>
      
      <div className="chart-info">
        <h3>Code Highlights</h3>
        <div className="code-snippet">
          <pre>{`// Basic D3 pattern: select → data → join
svg.selectAll("rect")
  .data(data)
  .join("rect")
  .attr("x", (_, i) => i * 90 + 50)
  .attr("y", d => height - 80 - d * 15)
  .attr("width", 70)
  .attr("height", d => d * 15)
  .attr("fill", "steelblue");`}</pre>
        </div>
        
        <h3>Key Concepts</h3>
        <ul>
          <li><strong>Data Binding:</strong> Using <code>.data()</code> to bind data to DOM elements</li>
          <li><strong>Enter/Update/Exit:</strong> The <code>.join()</code> method handles all three phases</li>
          <li><strong>Event Handling:</strong> Mouse events for interactivity</li>
          <li><strong>Scales:</strong> Mapping data values to visual coordinates</li>
        </ul>
      </div>
    </div>
  );
};

export default BarChartPage;
