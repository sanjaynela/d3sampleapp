import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const ScatterPlot = () => {
  const ref = useRef();

  useEffect(() => {
    // Clear any existing content
    d3.select(ref.current).selectAll("*").remove();

    const data = [
      { x: 10, y: 20 },
      { x: 20, y: 90 },
      { x: 30, y: 50 },
      { x: 40, y: 33 },
      { x: 15, y: 60 },
      { x: 25, y: 40 },
      { x: 35, y: 75 },
    ];

    const width = 300;
    const height = 150;
    const margin = { top: 10, right: 10, bottom: 30, left: 30 };

    const svg = d3.select(ref.current)
      .attr("width", width)
      .attr("height", height);

    // Create scales
    const xScale = d3.scaleLinear()
      .domain(d3.extent(data, d => d.x))
      .range([margin.left, width - margin.right]);

    const yScale = d3.scaleLinear()
      .domain(d3.extent(data, d => d.y))
      .range([height - margin.bottom, margin.top]);

    // Create axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale);

    // Add axes to SVG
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
      .attr("r", 5)
      .attr("fill", "green")
      .attr("stroke", "#fff")
      .attr("stroke-width", 2);

    // Add axis labels
    svg.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", 0 - margin.left)
      .attr("x", 0 - (height / 2))
      .attr("dy", "1em")
      .style("text-anchor", "middle")
      .style("font-size", "12px")
      .text("Y Value");

    svg.append("text")
      .attr("transform", `translate(${width / 2}, ${height - 5})`)
      .style("text-anchor", "middle")
      .style("font-size", "12px")
      .text("X Value");

  }, []);

  return (
    <div className="chart-container">
      <h3>Scatter Plot</h3>
      <svg ref={ref}></svg>
    </div>
  );
};

export default ScatterPlot;
