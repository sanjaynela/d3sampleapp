import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const LineChart = () => {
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
    ];

    const width = 300;
    const height = 150;
    const margin = { top: 20, right: 20, bottom: 20, left: 40 };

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

    // Create line generator
    const line = d3.line()
      .x(d => xScale(d.x))
      .y(d => yScale(d.y))
      .curve(d3.curveMonotoneX);

    // Add axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale);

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
      .attr("stroke-width", 2)
      .attr("d", line);

    // Add dots for data points
    svg.selectAll("circle")
      .data(data)
      .join("circle")
      .attr("cx", d => xScale(d.x))
      .attr("cy", d => yScale(d.y))
      .attr("r", 4)
      .attr("fill", "tomato")
      .attr("stroke", "#fff")
      .attr("stroke-width", 2);

  }, []);

  return (
    <div className="chart-container">
      <h3>Line Chart</h3>
      <svg ref={ref}></svg>
    </div>
  );
};

export default LineChart;
