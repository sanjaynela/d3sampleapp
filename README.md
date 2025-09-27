# D3.js Sample App

A React application demonstrating three fundamental D3.js chart types: bar chart, line chart, and scatter plot. This project accompanies the Medium article "Stop Copy-Pasting Chart Libraries: How I Finally Tackled D3.js (and Survived)".

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm or yarn

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📊 What's Included

### 1. Bar Chart (`src/components/BarChart.js`)
- Basic D3 selection and data binding
- Simple bar visualization with labels
- Demonstrates the fundamental D3 pattern: select → data → join

### 2. Line Chart (`src/components/LineChart.js`)
- Proper D3 scales and axes
- Smooth curve interpolation
- Data points with hover effects
- Shows how to use `d3.line()` and `d3.scaleLinear()`

### 3. Scatter Plot (`src/components/ScatterPlot.js`)
- Multiple data points with coordinates
- Proper margins and axis labels
- Demonstrates coordinate mapping with scales

## 🏗️ Project Structure

```
src/
├── components/
│   ├── BarChart.js      # Simple bar chart implementation
│   ├── LineChart.js     # Line chart with scales and axes
│   └── ScatterPlot.js   # Scatter plot with proper margins
├── App.js               # Main dashboard component
├── App.css              # Styling and responsive design
├── index.js             # React app entry point
└── index.css           # Global styles
```

## 🎯 Key D3.js Concepts Demonstrated

### Data Binding
```javascript
svg.selectAll("rect")
  .data(data)
  .join("rect")
  .attr("x", (_, i) => i * 45)
  .attr("y", d => height - d * 10)
```

### Scales
```javascript
const xScale = d3.scaleLinear()
  .domain(d3.extent(data, d => d.x))
  .range([margin.left, width - margin.right]);
```

### Line Generation
```javascript
const line = d3.line()
  .x(d => xScale(d.x))
  .y(d => yScale(d.y))
  .curve(d3.curveMonotoneX);
```

### Axes
```javascript
const xAxis = d3.axisBottom(xScale);
svg.append("g")
  .attr("transform", `translate(0,${height - margin.bottom})`)
  .call(xAxis);
```

## 🛠️ Common Patterns

### 1. Cleanup on Re-render
```javascript
useEffect(() => {
  // Clear any existing content
  d3.select(ref.current).selectAll("*").remove();
  // ... rest of D3 code
}, []);
```

### 2. Responsive Design
The charts use fixed dimensions for simplicity, but you can make them responsive by:
- Using `viewBox` instead of fixed width/height
- Listening to window resize events
- Using D3's `d3.select(window).on('resize', updateChart)`

### 3. Data Updates
To update charts with new data, modify the `useEffect` dependency array:
```javascript
useEffect(() => {
  // D3 code here
}, [data]); // Re-run when data changes
```

## 🎨 Styling Features

- **Modern Glass-morphism Design**: Semi-transparent backgrounds with backdrop blur
- **Responsive Grid Layout**: Charts adapt to different screen sizes
- **Hover Effects**: Subtle animations on chart containers
- **Professional Typography**: Clean, readable fonts and spacing

## 🚀 Next Steps

Try implementing these enhancements:

1. **Tooltips**: Add interactive tooltips on hover
2. **Animations**: Use D3 transitions for smooth animations
3. **Responsive Charts**: Make charts adapt to container size
4. **Multiple Datasets**: Combine different data sources
5. **Interactive Legends**: Add clickable legend items
6. **Real-time Data**: Connect to live data sources

## 📚 Learning Resources

- [D3.js Official Documentation](https://d3js.org/)
- [D3.js Gallery](https://observablehq.com/@d3/gallery)
- [D3.js Tutorials](https://observablehq.com/@d3/learn-d3)

## 🤝 Contributing

Feel free to submit issues and enhancement requests! This is a learning project, so contributions that improve the educational value are especially welcome.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Inspired by**: "Stop Copy-Pasting Chart Libraries: How I Finally Tackled D3.js (and Survived)" - Medium Article

**Built with**: React 18, D3.js v7, and lots of coffee ☕
