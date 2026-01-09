import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Area,
    AreaChart
} from 'recharts';
import './ChartCard.css';

/**
 * Trend Chart Component
 * Shows incidents over time with smooth line visualization
 */
export function TrendChart({ data }) {
    if (!data || data.length === 0) {
        return (
            <div className="chart-card">
                <h3 className="chart-title">📈 Incident Trends Over Time</h3>
                <div className="no-data">No trend data available</div>
            </div>
        );
    }

    return (
        <div className="chart-card chart-wide">
            <h3 className="chart-title">📈 Incident Trends Over Time</h3>
            <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis
                            dataKey="label"
                            stroke="rgba(255,255,255,0.5)"
                            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 11 }}
                            angle={-45}
                            textAnchor="end"
                            height={60}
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
                        />
                        <Area
                            type="monotone"
                            dataKey="count"
                            stroke="#6366f1"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorCount)"
                            name="Incidents"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
