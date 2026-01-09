import './KPICards.css';

/**
 * KPI Summary Cards Component
 * Displays key metrics at a glance
 */
export function KPICards({ kpis }) {
    const cards = [
        {
            title: 'Total Incidents',
            value: kpis.total?.toLocaleString() || '0',
            icon: '📊',
            color: 'var(--accent-blue)'
        },
        {
            title: 'Life Critical Violations',
            value: kpis.lcvCount?.toLocaleString() || '0',
            icon: '⚠️',
            color: 'var(--accent-red)'
        },
        {
            title: 'Avg Severity',
            value: kpis.avgSeverity || '0',
            icon: '📈',
            color: 'var(--accent-orange)'
        },
        {
            title: 'At-Risk Behavior',
            value: `${kpis.atRiskPercent || 0}%`,
            icon: '🔴',
            color: 'var(--accent-yellow)'
        },
        {
            title: 'Safe Behavior',
            value: `${kpis.safePercent || 0}%`,
            icon: '🟢',
            color: 'var(--accent-green)'
        }
    ];

    return (
        <div className="kpi-grid">
            {cards.map((card, index) => (
                <div
                    key={index}
                    className="kpi-card"
                    style={{ '--card-accent': card.color }}
                >
                    <div className="kpi-icon">{card.icon}</div>
                    <div className="kpi-content">
                        <span className="kpi-value">{card.value}</span>
                        <span className="kpi-title">{card.title}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}
