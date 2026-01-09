import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend
} from 'recharts';
import './ChartCard.css';

const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e'];

const BEHAVIOR_COLORS = {
    'Safe': '#22c55e',
    'At-Risk': '#f97316',
    'Unsafe Condition': '#ef4444',
    'Behavior': '#3b82f6',
    'Unknown': '#6b7280'
};

/**
 * Behavior Type Pie Chart
 */
export function BehaviorChart({ data }) {
    if (!data || data.length === 0) {
        return (
            <div className="chart-card">
                <h3 className="chart-title">🔄 Behavior Type Distribution</h3>
                <div className="no-data">No behavior data available</div>
            </div>
        );
    }

    return (
        <div className="chart-card">
            <h3 className="chart-title">🔄 Behavior Type Distribution</h3>
            <div className="chart-container">
                <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={3}
                            dataKey="value"
                            nameKey="name"
                            label={({ name, percent }) =>
                                `${name} (${(percent * 100).toFixed(0)}%)`
                            }
                            labelLine={{ stroke: 'rgba(255,255,255,0.3)' }}
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={BEHAVIOR_COLORS[entry.name] || COLORS[index % COLORS.length]}
                                    stroke="rgba(0,0,0,0.2)"
                                />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(17, 24, 39, 0.95)',
                                border: '1px solid rgba(99, 102, 241, 0.5)',
                                borderRadius: '8px',
                                color: '#fff'
                            }}
                            formatter={(value) => value.toLocaleString()}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

/**
 * Primary Categories Donut Chart
 */
export function CategoryChart({ data, title, icon = '📂' }) {
    if (!data || data.length === 0) {
        return (
            <div className="chart-card">
                <h3 className="chart-title">{icon} {title}</h3>
                <div className="no-data">No data available</div>
            </div>
        );
    }

    return (
        <div className="chart-card">
            <h3 className="chart-title">{icon} {title}</h3>
            <div className="chart-container">
                <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={90}
                            paddingAngle={2}
                            dataKey="value"
                            nameKey="name"
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                    stroke="rgba(0,0,0,0.2)"
                                />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(17, 24, 39, 0.95)',
                                border: '1px solid rgba(99, 102, 241, 0.5)',
                                borderRadius: '8px',
                                color: '#fff'
                            }}
                            formatter={(value) => value.toLocaleString()}
                        />
                        <Legend
                            layout="vertical"
                            align="right"
                            verticalAlign="middle"
                            wrapperStyle={{ fontSize: '11px', color: 'rgba(255,255,255,0.8)' }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
