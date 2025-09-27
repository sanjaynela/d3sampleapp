import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import BarChart from './components/BarChart';
import LineChart from './components/LineChart';
import ScatterPlot from './components/ScatterPlot';
import BarChartPage from './pages/BarChartPage';
import LineChartPage from './pages/LineChartPage';
import ScatterPlotPage from './pages/ScatterPlotPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/bar-chart" element={<BarChartPage />} />
          <Route path="/line-chart" element={<LineChartPage />} />
          <Route path="/scatter-plot" element={<ScatterPlotPage />} />
        </Routes>
      </div>
    </Router>
  );
}

function Dashboard() {
  return (
    <>
      <header className="App-header">
        <h1>D3.js Sample Dashboard</h1>
        <p>Stop Copy-Pasting Chart Libraries: How I Finally Tackled D3.js</p>
      </header>
      
      <main className="dashboard">
        <div className="charts-grid">
          <Link to="/bar-chart" className="chart-link">
            <div className="chart-container">
              <h3>Bar Chart</h3>
              <BarChart />
            </div>
          </Link>
          <Link to="/line-chart" className="chart-link">
            <div className="chart-container">
              <h3>Line Chart</h3>
              <LineChart />
            </div>
          </Link>
          <Link to="/scatter-plot" className="chart-link">
            <div className="chart-container">
              <h3>Scatter Plot</h3>
              <ScatterPlot />
            </div>
          </Link>
        </div>
        
        <div className="info-section">
          <h2>What You're Seeing</h2>
          <div className="info-cards">
            <div className="info-card">
              <h3>Bar Chart</h3>
              <p>Simple bar chart using basic D3 selection and data binding. Each bar represents a data point with labels.</p>
              <Link to="/bar-chart" className="card-link">View Details →</Link>
            </div>
            <div className="info-card">
              <h3>Line Chart</h3>
              <p>Line chart with proper scales, axes, and smooth curves. Demonstrates D3's scale functions and line generators.</p>
              <Link to="/line-chart" className="card-link">View Details →</Link>
            </div>
            <div className="info-card">
              <h3>Scatter Plot</h3>
              <p>Scatter plot with axes, margins, and proper scaling. Shows how to handle multiple data points with coordinates.</p>
              <Link to="/scatter-plot" className="card-link">View Details →</Link>
            </div>
          </div>
        </div>
        
        <div className="next-steps">
          <h2>Next Steps You Can Try</h2>
          <ul>
            <li>Add tooltips on hover</li>
            <li>Animate the line chart</li>
            <li>Combine multiple datasets in the scatterplot</li>
            <li>Make the charts responsive</li>
            <li>Add interactive legends</li>
          </ul>
        </div>
      </main>
    </>
  );
}

export default App;
