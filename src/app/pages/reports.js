import Layout from '../components/Layout/Layout';
import { useMemo, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function generateData(from, to) {
  const start = new Date(from);
  const end = new Date(to);
  const days = Math.max(1, Math.ceil((end - start)/(1000*60*60*24)));
  const labels = [];
  const data = [];
  for (let i=0;i<=days;i++){
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    labels.push(d.toISOString().slice(0,10));
    data.push(Math.floor(Math.random()*200)+20);
  }
  return { labels, data };
}

export default function Reports() {
  const today = new Date().toISOString().slice(0,10);
  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(today);

  const chartData = useMemo(() => {
    const g = generateData(from, to);
    return {
      labels: g.labels,
      datasets: [
        { label: 'Sales', data: g.data, fill: false, tension: 0.3 }
      ]
    };
  }, [from, to]);

  return (
    <Layout>
      <div className="bg-secondary shadow rounded p-4">
        <h2 className="text-lg font-semibold mb-2">Reports</h2>
        <div className="flex flex-col md:flex-row md:items-center md:space-x-4 mb-4">
          <div>
            <label className="text-sm">From</label>
            <input type="date" value={from} onChange={e=>setFrom(e.target.value)} className="block p-2 border rounded" />
          </div>
          <div>
            <label className="text-sm">To</label>
            <input type="date" value={to} onChange={e=>setTo(e.target.value)} className="block p-2 border rounded" />
          </div>
        </div>

        <div>
          <Line data={chartData} />
        </div>
      </div>
    </Layout>
  );
}
