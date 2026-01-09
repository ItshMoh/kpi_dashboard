# 🏗️ Near Miss Data Analysis Dashboard

An interactive React dashboard for visualizing and analyzing near miss incident data from construction sites. Built with React and Recharts.

![Dashboard Preview](https://img.shields.io/badge/React-18-blue) ![Recharts](https://img.shields.io/badge/Recharts-2.x-purple) ![Vite](https://img.shields.io/badge/Vite-7.x-yellow)

## Features

- **KPI Summary Cards** - Total incidents, LCVs, average severity, behavior percentages
- **Trend Analysis** - Interactive area chart showing incidents over time
- **Category Analysis** - Pie/donut charts for behavior types and primary categories
- **Severity Distribution** - Color-coded bar chart from None to Critical
- **Action Causes** - Horizontal bar chart of top incident causes
- **Breakdown Views** - Analysis by project, craft/trade, location, and company type

## Prerequisites

- Node.js (v18 or higher)
- npm

## Installation

```bash
# Clone or navigate to the project directory
cd near-miss-dashboard

# Install dependencies
npm install
```

## Running the Application

```bash
# Start the development server
npm run dev
```

The dashboard will be available at `http://localhost:5173`

## Building for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## Data

The dashboard reads from `public/data.json`. Place your near miss incident JSON data in this location. The expected format is an array of objects with fields like:

- `action_cause` - Root cause of the incident
- `behavior_type` - Safe, At-Risk, etc.
- `severity_level` - 0-4 severity rating
- `primary_category` - Incident category
- `job`, `craft_code`, `location` - Breakdown fields
- `year`, `month`, `week` - Time fields for trend analysis
- `is_lcv` - Life Critical Violation flag

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool
- **Recharts** - Charting library
- **CSS Variables** - Dark theme design system
