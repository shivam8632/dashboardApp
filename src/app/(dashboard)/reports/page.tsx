"use client";
import { useMemo, useState, useEffect } from "react";
import { Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function generateLineData(from: string, to: string) {
  const start = new Date(from);
  const end = new Date(to);
  const days = Math.max(
    1,
    Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  );

  const labels: string[] = [];
  const data: number[] = [];
  for (let i = 0; i <= days; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    labels.push(d.toISOString().slice(0, 10));
    data.push(Math.floor(Math.random() * 200) + 20);
  }
  return { labels, data };
}

function generatePieData() {
  const segments = ["Product A", "Product B", "Product C", "Product D"];
  return segments.map(() => Math.floor(Math.random() * 100) + 10);
}

export default function Reports() {
  const today = new Date().toISOString().slice(0, 10);

  // States
  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(today);
  const [timeframe, setTimeframe] = useState<"week" | "month" | "year">("week");
  const [theme, setTheme] = useState(
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );

  const [chartColors, setChartColors] = useState({
    text: "#111827",
    grid: "#e5e7eb",
    fontSize: 14,
  });

  // Observe theme changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(
        document.documentElement.classList.contains("dark") ? "dark" : "light"
      );
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  // Update from/to based on timeframe
  useEffect(() => {
    const today = new Date();
    let start: Date;

    if (timeframe === "week") {
      start = new Date(today);
      start.setDate(today.getDate() - 7);
    } else if (timeframe === "month") {
      start = new Date(today);
      start.setMonth(today.getMonth() - 1);
    } else {
      start = new Date(today);
      start.setFullYear(today.getFullYear() - 1);
    }

    setFrom(start.toISOString().slice(0, 10));
    setTo(today.toISOString().slice(0, 10));
  }, [timeframe]);

  // Line chart data
  const lineData = useMemo(() => {
    const g = generateLineData(from, to);
    const primaryColor = getCssVar("--color-primary", "#6366f1");

    return {
      labels: g.labels,
      datasets: [
        {
          label: "Sales",
          data: g.data,
          borderColor: primaryColor,
          backgroundColor: primaryColor + "33",
          fill: false,
          tension: 0.3,
        },
      ],
    };
  }, [from, to, theme]);

  // Pie chart data
  const pieData = useMemo(() => {
    const values = generatePieData();
    return {
      labels: ["Product A", "Product B", "Product C", "Product D"],
      datasets: [
        {
          label: "Distribution",
          data: values,
          backgroundColor: [
            "rgba(99,102,241,0.7)",
            "rgba(236,72,153,0.7)",
            "rgba(34,197,94,0.7)",
            "rgba(234,179,8,0.7)",
          ],
          borderColor: chartColors.grid,
          borderWidth: 1,
        },
      ],
    };
  }, [from, to, chartColors.grid]);

  // Chart options
  const lineOptions = useMemo(() => {
    const textColor = getCssVar("--color-text", "#111827");
    const borderColor = getCssVar("--color-border", "#e5e7eb");
    const fontSize = parseInt(getCssVar("--font-size-base", "14"), 10);

    return {
      responsive: true,
      plugins: { legend: { labels: { color: textColor, font: { size: fontSize } } } },
      scales: {
        x: { ticks: { color: textColor, font: { size: fontSize } }, grid: { color: borderColor } },
        y: { ticks: { color: textColor, font: { size: fontSize } }, grid: { color: borderColor } },
      },
    };
  }, [theme, from, to]);

  const pieOptions = useMemo(() => {
    const textColor = getCssVar("--color-text", "#111827");
    const fontSize = parseInt(getCssVar("--font-size-base", "14"), 10);
    return {
      responsive: true,
      plugins: { legend: { position: "bottom" as const, labels: { color: textColor, font: { size: fontSize } } } },
    };
  }, [theme, from, to]);

  function getCssVar(name: string, fallback: string) {
    const root = document.documentElement;
    return getComputedStyle(root).getPropertyValue(name).trim() || fallback;
  }

  const totalSales = lineData.datasets[0].data.reduce((a, b) => a + b, 0);

  return (
    <div className="bg-secondary shadow rounded p-4">
      <h2 className="text-xl md:text-2xl font-semibold mb-4">Reports</h2>

      {/* Calendar Icon Theme */}
      <style jsx global>{`
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(20%) sepia(100%) saturate(500%) hue-rotate(220deg);
          cursor: pointer;
        }
        .dark input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(90%) sepia(20%) saturate(300%) hue-rotate(180deg);
        }
      `}</style>

      {/* Timeframe Dropdown + Date Pickers */}
      <div className="flex flex-col md:flex-row md:items-center md:space-x-4 mb-4">
        <div className="flex flex-col">
          <label className="text-sm mr-2">Timeframe:</label>
          <select value={timeframe} onChange={(e) => setTimeframe(e.target.value as "week" | "month" | "year")} className="p-2 border rounded">
            <option value="week">Last 7 Days</option>
            <option value="month">Last Month</option>
            <option value="year">Last Year</option>
          </select>
        </div>

        <div className="flex space-x-2 md:ml-auto">
          <div>
            <label className="text-sm">From</label>
            <input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="block p-2 border rounded bg-[var(--color-bg)] text-[var(--color-text)]"
            />
          </div>
          <div>
            <label className="text-sm">To</label>
            <input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="block p-2 border rounded bg-[var(--color-bg)] text-[var(--color-text)]"
            />
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="mb-4 p-3 rounded bg-primary text-white font-medium">
        Total Sales: {totalSales}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-3 border border-base rounded bg-base">
          <h3 className="font-semibold mb-2">Sales Trend</h3>
          <div className="h-64">
            <Line data={lineData} options={{ ...lineOptions, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="p-3 border border-base rounded bg-base">
          <h3 className="font-semibold mb-2">Product Distribution</h3>
          <div className="h-64">
            <Pie data={pieData} options={{ ...pieOptions, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
}
