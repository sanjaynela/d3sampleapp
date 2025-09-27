import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import * as d3 from "d3";
import "./ChartPage.css";

const LineChartPage = () => {
  const ref = useRef();

  useEffect(() => {
    // Clear any existing content
    d3.select(ref.current).selectAll("*").remove();

    const data = [
      { x: 0, y: 20 },
      { x: 1, y: 40 },
      { x: 2, y: 35 },
      { x: 3, y: 50 },
      { x: 4, y: 70 },
      { x: 5, y: 65 },
      { x: 6, y: 80 },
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
      .text("Revenue Growth Over Time");

    // Create scales
    const xScale = d3.scaleLinear()
      .domain(d3.extent(data, d => d.x))
      .range([margin.left, width - margin.right]);

    const yScale = d3.scaleLinear()
      .domain(d3.extent(data, d => d.y))
      .range([height - margin.bottom, margin.top]);

    // Create line generator
    const line = d3.line()
      .x(d => xScale(d.x))
      .y(d => yScale(d.y))
      .curve(d3.curveMonotoneX);

    // Add axes
    const xAxis = d3.axisBottom(xScale)
      .tickFormat(d => `Q${d + 1}`);
    const yAxis = d3.axisLeft(yScale)
      .tickFormat(d => `$${d}k`);

    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(xAxis);

    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(yAxis);

    // Add the line
    svg.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "tomato")
      .attr("stroke-width", 3)
      .attr("d", line);

    // Add dots for data points
    svg.selectAll("circle")
      .data(data)
      .join("circle")
      .attr("cx", d => xScale(d.x))
      .attr("cy", d => yScale(d.y))
      .attr("r", 6)
      .attr("fill", "tomato")
      .attr("stroke", "#fff")
      .attr("stroke-width", 3)
      .on("mouseover", function(event, d) {
        d3.select(this)
          .attr("r", 8)
          .attr("fill", "orange");
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .attr("r", 6)
          .attr("fill", "tomato");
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
      .text("Revenue (thousands)");

    svg.append("text")
      .attr("transform", `translate(${width / 2}, ${height - 10})`)
      .style("text-anchor", "middle")
      .style("font-size", "14px")
      .style("fill", "#666")
      .text("Quarter");

  }, []);

  return (
    <div className="chart-page">
      <div className="chart-header">
        <Link to="/" className="back-button">← Back to Dashboard</Link>
        <h1>Line Chart - Revenue Growth</h1>
        <p>Smooth line chart showing quarterly revenue growth with interactive data points</p>
      </div>
      
      <div className="chart-container-large">
        <svg ref={ref}></svg>
      </div>
      
      <div className="chart-info">
        <h3>Code Highlights</h3>
        <div className="code-snippet">
          <pre>{`// Line generation with scales
const line = d3.line()
  .x(d => xScale(d.x))
  .y(d => yScale(d.y))
  .curve(d3.curveMonotoneX);

// Create scales for proper mapping
const xScale = d3.scaleLinear()
  .domain(d3.extent(data, d => d.x))
  .range([margin.left, width - margin.right]);`}</pre>
        </div>
        
        <h3>Key Concepts</h3>
        <ul>
          <li><strong>Scales:</strong> Mapping data domains to visual ranges</li>
          <li><strong>Line Generator:</strong> Using <code>d3.line()</code> to create path data</li>
          <li><strong>Curves:</strong> Different interpolation methods for smooth lines</li>
          <li><strong>Axes:</strong> Automatic axis generation with <code>d3.axis()</code></li>
        </ul>
      </div>
    </div>
  );
};

export default LineChartPage;
