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

const BAR_COLORS = [
    '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899',
    '#f43f5e', '#f97316', '#eab308', '#84cc16', '#22c55e',
    '#14b8a6', '#06b6d4'
];

/**
 * Horizontal Bar Chart Component
 * Used for action causes, jobs, craft codes, locations
 */
export function HorizontalBarChart({ data, title, icon = '📊' }) {
    if (!data || data.length === 0) {
        return (
            <div className="chart-card">
                <h3 className="chart-title">{icon} {title}</h3>
                <div className="no-data">No data available</div>
            </div>
        );
    }

    // Truncate long names for display
    const truncatedData = data.map(item => ({
        ...item,
        displayName: item.name.length > 25
            ? item.name.substring(0, 25) + '...'
            : item.name
    }));

    return (
        <div className="chart-card">
            <h3 className="chart-title">{icon} {title}</h3>
            <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                        data={truncatedData}
                        layout="vertical"
                        margin={{ top: 10, right: 30, left: 100, bottom: 10 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={false} />
                        <XAxis
                            type="number"
                            stroke="rgba(255,255,255,0.5)"
                            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 11 }}
                        />
                        <YAxis
                            dataKey="displayName"
                            type="category"
                            stroke="rgba(255,255,255,0.5)"
                            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 11 }}
                            width={95}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(17, 24, 39, 0.95)',
                                border: '1px solid rgba(99, 102, 241, 0.5)',
                                borderRadius: '8px',
                                color: '#fff'
                            }}
                            labelFormatter={(label) => {
                                const item = truncatedData.find(d => d.displayName === label);
                                return item ? item.name : label;
                            }}
                            formatter={(value) => [value.toLocaleString(), 'Count']}
                        />
                        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                            {truncatedData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={BAR_COLORS[index % BAR_COLORS.length]}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

/**
 * Compact list for simple breakdown views
 */
export function BreakdownList({ data, title, icon = '📋' }) {
    if (!data || data.length === 0) {
        return (
            <div className="chart-card chart-small">
                <h3 className="chart-title">{icon} {title}</h3>
                <div className="no-data">No data available</div>
            </div>
        );
    }

    const maxValue = Math.max(...data.map(d => d.value));

    return (
        <div className="chart-card chart-small">
            <h3 className="chart-title">{icon} {title}</h3>
            <div className="breakdown-list">
                {data.slice(0, 8).map((item, index) => (
                    <div key={index} className="breakdown-item">
                        <div className="breakdown-info">
                            <span className="breakdown-name">{item.name || 'Unknown'}</span>
                            <span className="breakdown-value">{item.value.toLocaleString()}</span>
                        </div>
                        <div className="breakdown-bar-bg">
                            <div
                                className="breakdown-bar-fill"
                                style={{
                                    width: `${(item.value / maxValue) * 100}%`,
                                    backgroundColor: BAR_COLORS[index % BAR_COLORS.length]
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
