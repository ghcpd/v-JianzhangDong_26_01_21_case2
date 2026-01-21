/**
 * ============================================================================
 * ANALYTICS PANEL COMPONENT
 * ============================================================================
 * 
 * Visual analytics dashboard showing habit completion trends,
 * weekly summaries, and progress charts.
 * 
 * Design Decisions:
 * - Interactive charts using Recharts library
 * - Color-coded data visualization
 * - Summary cards with key metrics
 * - Responsive layout for all screen sizes
 */

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { useHabits } from '../context/HabitContext';
import { CATEGORY_COLORS, HabitCategory } from '../types';
import './AnalyticsPanel.css';

const AnalyticsPanel: React.FC = () => {
  const { state } = useHabits();

  // Generate last 30 days completion data
  const completionData = useMemo(() => {
    const data = [];
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
      const date = subDays(today, i);
      const dateStr = format(date, 'yyyy-MM-dd');
      
      const activeHabits = state.habits.filter((h) => {
        const createdAt = new Date(h.createdAt);
        return createdAt <= date;
      });

      const completed = activeHabits.filter((h) => h.completedDates.includes(dateStr)).length;
      const total = activeHabits.length || 1;
      const rate = Math.round((completed / total) * 100);

      data.push({
        date: format(date, 'MMM d'),
        fullDate: dateStr,
        completed,
        total,
        rate,
      });
    }

    return data;
  }, [state.habits]);

  // Weekly data (current week)
  const weeklyData = useMemo(() => {
    const today = new Date();
    const weekStart = startOfWeek(today, { weekStartsOn: 1 }); // Monday
    const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
    const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

    return days.map((day) => {
      const dateStr = format(day, 'yyyy-MM-dd');
      const activeHabits = state.habits.filter((h) => h.status === 'Active');
      const completed = activeHabits.filter((h) => h.completedDates.includes(dateStr)).length;
      const isToday = isSameDay(day, today);
      const isFuture = day > today;

      return {
        day: format(day, 'EEE'),
        completed: isFuture ? 0 : completed,
        target: activeHabits.length,
        isToday,
        isFuture,
      };
    });
  }, [state.habits]);

  // Category distribution
  const categoryData = useMemo(() => {
    const distribution: Record<string, number> = {};
    
    state.habits.forEach((habit) => {
      distribution[habit.category] = (distribution[habit.category] || 0) + 1;
    });

    return Object.entries(distribution).map(([category, count]) => ({
      name: category,
      value: count,
      color: CATEGORY_COLORS[category as HabitCategory]?.primary || '#6366f1',
    }));
  }, [state.habits]);

  // Calculate summary stats
  const summaryStats = useMemo(() => {
    const today = new Date();
    const todayStr = format(today, 'yyyy-MM-dd');
    const activeHabits = state.habits.filter((h) => h.status === 'Active');
    
    const completedToday = activeHabits.filter((h) => h.completedDates.includes(todayStr)).length;
    const todayRate = activeHabits.length > 0 ? Math.round((completedToday / activeHabits.length) * 100) : 0;

    // Weekly average
    const last7Days = completionData.slice(-7);
    const weeklyAvg = Math.round(last7Days.reduce((sum, d) => sum + d.rate, 0) / 7);

    // Best streak across all habits
    const bestStreak = Math.max(...state.habits.map((h) => h.longestStreak), 0);

    // Most consistent habit
    const mostConsistent = state.habits.reduce((best, habit) => {
      return habit.totalCompletions > (best?.totalCompletions || 0) ? habit : best;
    }, state.habits[0]);

    return {
      todayRate,
      completedToday,
      totalToday: activeHabits.length,
      weeklyAvg,
      bestStreak,
      mostConsistent: mostConsistent?.name || '-',
    };
  }, [state.habits, completionData]);

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{label}</p>
          <p className="tooltip-value">{payload[0].value}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="analytics-panel">
      {/* Summary Cards */}
      <div className="summary-cards">
        <motion.div
          className="summary-card today"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
        >
          <div className="card-icon">📊</div>
          <div className="card-content">
            <span className="card-value">{summaryStats.todayRate}%</span>
            <span className="card-label">Today's Progress</span>
            <span className="card-detail">{summaryStats.completedToday}/{summaryStats.totalToday} completed</span>
          </div>
        </motion.div>

        <motion.div
          className="summary-card weekly"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="card-icon">📈</div>
          <div className="card-content">
            <span className="card-value">{summaryStats.weeklyAvg}%</span>
            <span className="card-label">Weekly Average</span>
            <span className="card-detail">Last 7 days</span>
          </div>
        </motion.div>

        <motion.div
          className="summary-card streak"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="card-icon">🔥</div>
          <div className="card-content">
            <span className="card-value">{summaryStats.bestStreak}</span>
            <span className="card-label">Best Streak</span>
            <span className="card-detail">Longest run</span>
          </div>
        </motion.div>

        <motion.div
          className="summary-card consistent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="card-icon">⭐</div>
          <div className="card-content">
            <span className="card-value-text">{summaryStats.mostConsistent}</span>
            <span className="card-label">Most Consistent</span>
            <span className="card-detail">Top performer</span>
          </div>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        {/* 30-Day Trend */}
        <motion.div
          className="chart-card trend-chart"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3>📅 30-Day Completion Trend</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={completionData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                  interval="preserveStartEnd"
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                  domain={[0, 100]}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorRate)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Weekly Progress */}
        <motion.div
          className="chart-card weekly-chart"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3>📆 This Week</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyData}>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 13 }}
                />
                <YAxis hide />
                <Tooltip
                  formatter={(value: number) => [value, 'Completed']}
                  contentStyle={{
                    background: 'rgba(30, 41, 59, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: 'white',
                  }}
                />
                <Bar
                  dataKey="completed"
                  radius={[4, 4, 0, 0]}
                  fill="#22c55e"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Category Distribution */}
        {categoryData.length > 0 && (
          <motion.div
            className="chart-card category-chart"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3>🎯 Habits by Category</h3>
            <div className="chart-container pie-container">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number, name: string) => [value, name]}
                    contentStyle={{
                      background: 'rgba(30, 41, 59, 0.95)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      color: 'white',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="category-legend">
                {categoryData.map((cat) => (
                  <div key={cat.name} className="legend-item">
                    <span className="legend-color" style={{ background: cat.color }} />
                    <span className="legend-label">{cat.name}</span>
                    <span className="legend-value">{cat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* No Data State */}
      {state.habits.length === 0 && (
        <motion.div
          className="no-data-state"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="no-data-icon">📊</div>
          <h3>No Analytics Yet</h3>
          <p>Create some habits and start tracking to see your analytics here!</p>
        </motion.div>
      )}
    </div>
  );
};

export default AnalyticsPanel;
