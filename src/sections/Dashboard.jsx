import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const tabs = [
  { id: 'overview', label: 'Overview', icon: '◉' },
  { id: 'analytics', label: 'Analytics', icon: '📊' },
  { id: 'automations', label: 'Automations', icon: '⚡' },
  { id: 'settings', label: 'Settings', icon: '⚙️' }
];

const statsCards = [
  { label: 'Total Data Processed', value: '10.4 TB', change: '+12.3%', trend: 'up', progress: 85 },
  { label: 'Active Insights', value: '1,284', change: '+8.7%', trend: 'up', progress: 72 },
  { label: 'AI Accuracy', value: '99.9%', change: '+0.2%', trend: 'up', progress: 98 },
  { label: 'Processing Time', value: '48ms', change: '-15.2%', trend: 'down', progress: 65 }
];

const recentActivity = [
  { id: 1, action: 'New dataset uploaded', source: 'Sales API', time: '2 min ago', status: 'success' },
  { id: 2, action: 'Insight generated', source: 'Customer Behavior', time: '5 min ago', status: 'success' },
  { id: 3, action: 'Automation triggered', source: 'Lead Scoring', time: '12 min ago', status: 'success' },
  { id: 4, action: 'Data anomaly detected', source: 'Server Metrics', time: '1 hour ago', status: 'warning' },
  { id: 5, action: 'Model retrained', source: 'Prediction Engine', time: '3 hours ago', status: 'success' }
];

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-header">
        <div className="logo-mini">
          <span className="logo-icon">✦</span>
          <span className="logo-text">Xai</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span className="nav-label">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div 
                className="active-indicator"
                layoutId="activeTab"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </button>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">AA</div>
          <div className="user-details">
            <span className="user-name">Atif Aziz</span>
            <span className="user-role">Admin</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

const StatsCard = ({ stat, index }) => {
  return (
    <motion.div 
      className="stats-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <div className="stats-header">
        <span className="stats-label">{stat.label}</span>
        <span className={`stats-change ${stat.trend}`}>
          {stat.change}
        </span>
      </div>
      <div className="stats-value">{stat.value}</div>
      <div className="stats-bar">
        <motion.div 
          className="stats-bar-fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${stat.progress}%` }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + index * 0.1, duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
};

const ActivityItem = ({ activity, index }) => {
  const statusColors = {
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444'
  };
  
  return (
    <motion.div 
      className="activity-item"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div 
        className="activity-dot" 
        style={{ background: statusColors[activity.status] }}
      />
      <div className="activity-content">
        <span className="activity-action">{activity.action}</span>
        <span className="activity-source">{activity.source}</span>
      </div>
      <span className="activity-time">{activity.time}</span>
    </motion.div>
  );
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <section id="dashboard" className="dashboard-section">
      <div className="section-header">
        <motion.span 
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Product Preview
        </motion.span>
        
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Intelligence Dashboard
        </motion.h2>
      </div>

      <motion.div 
        className="dashboard-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="dashboard-main">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="dashboard-content"
            >
              <div className="stats-grid">
                {statsCards.map((stat, index) => (
                  <StatsCard key={stat.label} stat={stat} index={index} />
                ))}
              </div>
              
              <div className="dashboard-panels">
                <div className="panel chart-panel">
                  <div className="panel-header">
                    <h3>Data Processing Trend</h3>
                    <span className="panel-badge">Live</span>
                  </div>
                  <div className="chart-placeholder">
                    <svg viewBox="0 0 400 150" className="chart-svg">
                      <defs>
                        <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path 
                        d="M0,120 Q50,100 100,90 T200,60 T300,40 T400,20" 
                        fill="none" 
                        stroke="#22d3ee" 
                        strokeWidth="2"
                      />
                      <path 
                        d="M0,120 Q50,100 100,90 T200,60 T300,40 T400,20 L400,150 L0,150 Z" 
                        fill="url(#chartGradient)"
                      />
                    </svg>
                  </div>
                </div>
                
                <div className="panel activity-panel">
                  <div className="panel-header">
                    <h3>Recent Activity</h3>
                    <button className="view-all-btn">View All</button>
                  </div>
                  <div className="activity-list">
                    {recentActivity.map((activity, index) => (
                      <ActivityItem key={activity.id} activity={activity} index={index} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </motion.div>
    </section>
  );
};

export default Dashboard;
