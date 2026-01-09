import { useNearMissData } from './hooks/useNearMissData';
import { KPICards } from './components/KPICards';
import { TrendChart } from './components/TrendChart';
import { SeverityChart } from './components/SeverityChart';
import { BehaviorChart, CategoryChart } from './components/CategoryCharts';
import { HorizontalBarChart, BreakdownList } from './components/BreakdownCharts';
import './App.css';

function App() {
  const { loading, error, data } = useNearMissData();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <h2>⚠️ Error Loading Data</h2>
        <p>{error}</p>
        <p>Please ensure the data.json file exists in the public folder.</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1>🏗️ Near Miss Dashboard</h1>
          <p className="subtitle">Construction Safety Analytics • {data.kpis.total?.toLocaleString()} Records</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-content">
        {/* KPI Section */}
        <section className="section">
          <KPICards kpis={data.kpis} />
        </section>

        {/* Trend Analysis */}
        <section className="section">
          <TrendChart data={data.trends} />
        </section>

        {/* Category Overview */}
        <section className="section">
          <h2 className="section-title">📊 Category Analysis</h2>
          <div className="charts-grid">
            <BehaviorChart data={data.behaviors} />
            <SeverityChart data={data.severity} />
            <CategoryChart
              data={data.primaryCategories}
              title="Primary Categories"
              icon="🏷️"
            />
          </div>
        </section>

        {/* Action Causes */}
        <section className="section">
          <h2 className="section-title">🔍 Action Causes</h2>
          <div className="charts-grid">
            <HorizontalBarChart
              data={data.actionCauses}
              title="Top Action Causes"
              icon="⚡"
            />
            <CategoryChart
              data={data.unsafeConditions}
              title="Condition vs Behavior"
              icon="⚠️"
            />
          </div>
        </section>

        {/* Breakdown Views */}
        <section className="section">
          <h2 className="section-title">📋 Breakdown Analysis</h2>
          <div className="breakdown-grid">
            <BreakdownList
              data={data.jobs}
              title="By Project"
              icon="🏢"
            />
            <BreakdownList
              data={data.craftCodes}
              title="By Craft/Trade"
              icon="👷"
            />
            <BreakdownList
              data={data.locations}
              title="By Location"
              icon="📍"
            />
            <BreakdownList
              data={data.companyTypes}
              title="By Company Type"
              icon="🏭"
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>Near Miss Data Analysis Dashboard • Built with React & Recharts</p>
      </footer>
    </div>
  );
}

export default App;
