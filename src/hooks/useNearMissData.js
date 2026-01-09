import { useState, useEffect } from 'react';
import {
    countByField,
    groupByMonthYear,
    getSeverityDistribution,
    calculateKPIs,
    getBehaviorDistribution
} from '../utils/dataUtils';

/**
 * Custom hook to load and process near miss data
 * @returns {Object} Processed data and loading state
 */
export function useNearMissData() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [data, setData] = useState({
        raw: [],
        kpis: {},
        trends: [],
        severity: [],
        behaviors: [],
        actionCauses: [],
        primaryCategories: [],
        jobs: [],
        craftCodes: [],
        locations: [],
        companyTypes: [],
        unsafeConditions: []
    });

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                const response = await fetch('/data.json');

                if (!response.ok) {
                    throw new Error('Failed to load data');
                }

                const rawData = await response.json();

                // Process all aggregations
                const processed = {
                    raw: rawData,
                    kpis: calculateKPIs(rawData),
                    trends: groupByMonthYear(rawData),
                    severity: getSeverityDistribution(rawData),
                    behaviors: getBehaviorDistribution(rawData),
                    actionCauses: countByField(rawData, 'action_cause', 12),
                    primaryCategories: countByField(rawData, 'primary_category', 10),
                    jobs: countByField(rawData, 'job', 10),
                    craftCodes: countByField(rawData, 'craft_code', 10),
                    locations: countByField(rawData, 'location', 10),
                    companyTypes: countByField(rawData, 'company_type', 5),
                    unsafeConditions: countByField(rawData, 'unsafe_condition_or_behavior', 5)
                };

                setData(processed);
                setError(null);
            } catch (err) {
                console.error('Error loading data:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    return { loading, error, data };
}
