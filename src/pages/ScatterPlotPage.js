import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import * as d3 from "d3";
import "./ChartPage.css";

const ScatterPlotPage = () => {
  const ref = useRef();

  useEffect(() => {
    // Clear any existing content
    d3.select(ref.current).selectAll("*").remove();

    const data = [
      { x: 10, y: 20, category: "A" },
      { x: 20, y: 90, category: "B" },
      { x: 30, y: 50, category: "A" },
      { x: 40, y: 33, category: "C" },
      { x: 15, y: 60, category: "B" },
      { x: 25, y: 40, category: "A" },
      { x: 35, y: 75, category: "C" },
      { x: 45, y: 85, category: "B" },
      { x: 50, y: 30, category: "A" },
    ];

    const width = 600;
    const height = 300;
    const margin = { top: 40, right: 40, bottom: 40, left: 60 };

    const svg = d3.select(ref.current)
      .attr("width", width)
      .attr("height", height);

    // Add title
    svg.append("text")
      .attr("x", width / 2)
      .attr("y", 25)
      .attr("text-anchor", "middle")
      .attr("font-size", "18px")
      .attr("font-weight", "bold")
      .attr("fill", "#333")
      .text("Performance vs Effort Analysis");

    // Create scales
    const xScale = d3.scaleLinear()
      .domain(d3.extent(data, d => d.x))
      .range([margin.left, width - margin.right]);

    const yScale = d3.scaleLinear()
      .domain(d3.extent(data, d => d.y))
      .range([height - margin.bottom, margin.top]);

    // Color scale for categories
    const colorScale = d3.scaleOrdinal()
      .domain(["A", "B", "C"])
      .range(["#1f77b4", "#ff7f0e", "#2ca02c"]);

    // Create axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale);

    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(xAxis);

    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(yAxis);

    // Add circles for data points
    svg.selectAll("circle")
      .data(data)
      .join("circle")
      .attr("cx", d => xScale(d.x))
      .attr("cy", d => yScale(d.y))
      .attr("r", 8)
      .attr("fill", d => colorScale(d.category))
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .on("mouseover", function(event, d) {
        d3.select(this)
          .attr("r", 12)
          .attr("stroke-width", 3);
        
        // Show tooltip
        const tooltip = d3.select("body").append("div")
          .attr("class", "tooltip")
          .style("position", "absolute")
          .style("background", "rgba(0,0,0,0.8)")
          .style("color", "white")
          .style("padding", "8px")
          .style("border-radius", "4px")
          .style("font-size", "12px")
          .style("pointer-events", "none")
          .style("opacity", 0);

        tooltip.transition().duration(200).style("opacity", 1);
        tooltip.html(`Category: ${d.category}<br/>X: ${d.x}<br/>Y: ${d.y}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 10) + "px");
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .attr("r", 8)
          .attr("stroke-width", 2);
        
        d3.selectAll(".tooltip").remove();
      });

    // Add axis labels
    svg.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", 0 - margin.left)
      .attr("x", 0 - (height / 2))
      .attr("dy", "1em")
      .style("text-anchor", "middle")
      .style("font-size", "14px")
      .style("fill", "#666")
      .text("Performance Score");

    svg.append("text")
      .attr("transform", `translate(${width / 2}, ${height - 10})`)
      .style("text-anchor", "middle")
      .style("font-size", "14px")
      .style("fill", "#666")
      .text("Effort Level");

    // Add legend
    const legend = svg.append("g")
      .attr("transform", `translate(${width - 100}, 50)`);

    const categories = ["A", "B", "C"];
    const legendItems = legend.selectAll(".legend-item")
      .data(categories)
      .join("g")
      .attr("class", "legend-item")
      .attr("transform", (d, i) => `translate(0, ${i * 20})`);

    legendItems.append("circle")
      .attr("r", 6)
      .attr("fill", d => colorScale(d));

    legendItems.append("text")
      .attr("x", 15)
      .attr("y", 0)
      .attr("dy", "0.35em")
      .style("font-size", "12px")
      .text(d => `Category ${d}`);

  }, []);

  return (
    <div className="chart-page">
      <div className="chart-header">
        <Link to="/" className="back-button">← Back to Dashboard</Link>
        <h1>Scatter Plot - Performance Analysis</h1>
        <p>Interactive scatter plot with categories, tooltips, and legend</p>
      </div>
      
      <div className="chart-container-large">
        <svg ref={ref}></svg>
      </div>
      
      <div className="chart-info">
        <h3>Code Highlights</h3>
        <div className="code-snippet">
          <pre>{`// Color scale for categories
const colorScale = d3.scaleOrdinal()
  .domain(["A", "B", "C"])
  .range(["#1f77b4", "#ff7f0e", "#2ca02c"]);

// Interactive tooltips
.on("mouseover", function(event, d) {
  // Show tooltip with data
})
.on("mouseout", function(event, d) {
  // Hide tooltip
});`}</pre>
        </div>
        
        <h3>Key Concepts</h3>
        <ul>
          <li><strong>Multiple Scales:</strong> Different scales for different data dimensions</li>
          <li><strong>Color Mapping:</strong> Using <code>d3.scaleOrdinal()</code> for categorical data</li>
          <li><strong>Interactive Elements:</strong> Mouse events for tooltips and hover effects</li>
          <li><strong>Legends:</strong> Visual representation of data categories</li>
        </ul>
      </div>
    </div>
  );
};

export default ScatterPlotPage;
