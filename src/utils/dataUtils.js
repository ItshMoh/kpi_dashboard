/**
 * Data utility functions for aggregating and processing near miss data
 */

/**
 * Count occurrences by a given field
 * @param {Array} data - Array of records
 * @param {string} field - Field name to count by
 * @param {number} limit - Maximum items to return (default: 10)
 * @returns {Array} Sorted array of {name, value} objects
 */
export function countByField(data, field, limit = 10) {
  const counts = {};
  
  data.forEach(item => {
    const value = item[field] || 'Unknown';
    if (value === '' || value === null || value === undefined) return;
    counts[value] = (counts[value] || 0) + 1;
  });
  
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, limit);
}

/**
 * Group data by month/year for trend analysis
 * @param {Array} data - Array of records
 * @returns {Array} Array of {period, count} objects
 */
export function groupByMonthYear(data) {
  const groups = {};
  
  data.forEach(item => {
    if (!item.year || !item.month) return;
    const key = `${item.year}-${String(item.month).padStart(2, '0')}`;
    groups[key] = (groups[key] || 0) + 1;
  });
  
  return Object.entries(groups)
    .map(([period, count]) => ({
      period,
      count,
      label: formatPeriod(period)
    }))
    .sort((a, b) => a.period.localeCompare(b.period));
}

/**
 * Format period string for display
 */
function formatPeriod(period) {
  const [year, month] = period.split('-');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${monthNames[parseInt(month) - 1]} ${year}`;
}

/**
 * Calculate severity distribution
 * @param {Array} data - Array of records
 * @returns {Array} Array of {level, count, label} objects
 */
export function getSeverityDistribution(data) {
  const levels = {};
  
  data.forEach(item => {
    const level = item.severity_level ?? 0;
    levels[level] = (levels[level] || 0) + 1;
  });
  
  const severityLabels = {
    0: 'None',
    1: 'Low',
    2: 'Medium',
    3: 'High',
    4: 'Critical'
  };
  
  return Object.entries(levels)
    .map(([level, count]) => ({
      level: parseInt(level),
      count,
      label: severityLabels[level] || `Level ${level}`
    }))
    .sort((a, b) => a.level - b.level);
}

/**
 * Calculate KPI metrics
 * @param {Array} data - Array of records
 * @returns {Object} KPI metrics
 */
export function calculateKPIs(data) {
  const total = data.length;
  const lcvCount = data.filter(item => item.is_lcv === true).length;
  
  const severitySum = data.reduce((sum, item) => 
    sum + (item.severity_level || 0), 0);
  const avgSeverity = total > 0 ? (severitySum / total).toFixed(2) : 0;
  
  const atRiskCount = data.filter(item => 
    item.behavior_type === 'At-Risk').length;
  const atRiskPercent = total > 0 
    ? ((atRiskCount / total) * 100).toFixed(1) 
    : 0;
  
  const safeCount = data.filter(item => 
    item.behavior_type === 'Safe').length;
  const safePercent = total > 0 
    ? ((safeCount / total) * 100).toFixed(1) 
    : 0;
  
  return {
    total,
    lcvCount,
    avgSeverity,
    atRiskPercent,
    safePercent
  };
}

/**
 * Get behavior type distribution
 * @param {Array} data - Array of records
 * @returns {Array} Array of {name, value} objects
 */
export function getBehaviorDistribution(data) {
  const behaviors = {};
  
  data.forEach(item => {
    const type = item.behavior_type || 'Unknown';
    behaviors[type] = (behaviors[type] || 0) + 1;
  });
  
  return Object.entries(behaviors)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}
