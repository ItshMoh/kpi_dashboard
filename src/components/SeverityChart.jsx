import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';
import './ChartCard.css';

const SEVERITY_COLORS = [
    '#22c55e', // 0 - None (green)
    '#84cc16', // 1 - Low (lime)
    '#eab308', // 2 - Medium (yellow)
    '#f97316', // 3 - High (orange)
    '#ef4444', // 4 - Critical (red)
];

/**
 * Severity Distribution Chart
 * Color-coded bar chart showing severity levels
 */
export function SeverityChart({ data }) {
    if (!data || data.length === 0) {
        return (
            <div className="chart-card">
                <h3 className="chart-title">🎯 Severity Distribution</h3>
                <div className="no-data">No severity data available</div>
            </div>
        );
    }

    return (
        <div className="chart-card">
            <h3 className="chart-title">🎯 Severity Distribution</h3>
            <div className="chart-container">
                <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis
                            dataKey="label"
                            stroke="rgba(255,255,255,0.5)"
                            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
                        />
                        <YAxis
                            stroke="rgba(255,255,255,0.5)"
                            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(17, 24, 39, 0.95)',
                                border: '1px solid rgba(99, 102, 241, 0.5)',
                                borderRadius: '8px',
                                color: '#fff'
                            }}
                            labelStyle={{ color: '#a5b4fc' }}
                            formatter={(value) => [value.toLocaleString(), 'Count']}
                        />
                        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={SEVERITY_COLORS[entry.level] || '#6366f1'}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
