import React, { useState, useEffect } from 'react'
import './css//Dashboard.css'
import { getCurrentUser, getAuthToken } from './utils/auth'
import { getDashboardStats, getRecentActivity } from './utils/api'
import { FiGlobe, FiShield, FiAlertTriangle, FiCheckCircle, FiTrendingUp, FiActivity, FiClock, FiUsers } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState({
    domains: 0,
    scans: 0,
    vulnerabilities: 0,
    reports: 0
  })
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const currentUser = getCurrentUser()
    setUser(currentUser)
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [statsResponse, activitiesResponse] = await Promise.all([
        getDashboardStats(),
        getRecentActivity()
      ])
      setStats(statsResponse.stats)
      setActivities(activitiesResponse.activities || [])
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!user || loading) {
    return (
      <div className='dashboard'>
        <div className='loading-container'>
          <div className='loading-spinner'></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    )
  }

  const getSecurityScore = () => {
    const total = stats.domains * 100
    const issues = stats.vulnerabilities * 20
    return Math.max(0, Math.min(100, total - issues))
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className='dashboard'>
      <div className='dashboard-header'>
        <div className='header-content'>
          <div className='welcome-section'>
            <h1>Welcome back, {user.firstName}!</h1>
            <p>Monitor your security posture and manage vulnerabilities</p>
          </div>
          <div className='security-score'>
            <div className='score-circle'>
              <div className='score-value'>{getSecurityScore()}</div>
              <div className='score-label'>Security Score</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className='dashboard-grid'>
        <div className='stats-section'>
          <div className='stats-grid'>
            <div className='stat-card domains'>
              <div className='stat-icon'>
                <FiGlobe size={28} />
              </div>
              <div className='stat-content'>
                <h3>{stats.domains}</h3>
                <p>Protected Domains</p>
<span className='stat-trend'>{stats.domains > 0 ? 'Active domains' : 'No domains yet'}</span>
              </div>
            </div>
            
            <div className='stat-card scans'>
              <div className='stat-icon'>
                <FiShield size={28} />
              </div>
              <div className='stat-content'>
                <h3>{stats.scans}</h3>
                <p>Security Scans</p>
<span className='stat-trend'>{stats.scans > 0 ? 'Scans completed' : 'No scans yet'}</span>
              </div>
            </div>
            
            <div className='stat-card vulnerabilities'>
              <div className='stat-icon'>
                <FiAlertTriangle size={28} />
              </div>
              <div className='stat-content'>
                <h3>{stats.vulnerabilities}</h3>
                <p>Active Issues</p>
<span className='stat-trend'>{stats.vulnerabilities > 0 ? 'Demo data' : 'No issues'}</span>
              </div>
            </div>
            
            <div className='stat-card generated-reports'>
              <div className='stat-icon'>
                <FiCheckCircle size={28} />
              </div>
              <div className='stat-content'>
                <h3>{stats.reports}</h3>
                <p>Generated Reports</p>
<span className='stat-trend'>{stats.reports > 0 ? 'Reports available' : 'No reports yet'}</span>
              </div>
            </div>

          </div>
        </div>

        <div className='content-grid'>
          <div className='quick-actions-card'>
            <div className='card-header'>
              <h3><FiTrendingUp size={20} /> Quick Actions</h3>
            </div>
            <div className='action-buttons'>
              <button className='action-btn primary' onClick={() => navigate('/scan')}>
                <FiShield size={18} />
                Start Security Scan
              </button>
              <button className='action-btn secondary' onClick={() => navigate('/report')}>
                <FiCheckCircle size={18} />
                View Reports
              </button>
              <button className='action-btn tertiary' onClick={() => navigate('/plans')}>
                <FiTrendingUp size={18} />
                Upgrade Plan
              </button>
            </div>
          </div>

          <div className='activity-card'>
            <div className='card-header'>
              <h3><FiActivity size={20} /> Recent Activity</h3>
            </div>
            <div className='activity-list'>
              {activities.length > 0 ? (
                activities.slice(0, 5).map((activity, index) => (
                  <div key={index} className='activity-item'>
                    <div className='activity-icon'>
                      {activity.type === 'domain_added' && <FiGlobe size={16} />}
                      {activity.type === 'scan_completed' && <FiShield size={16} />}
                      {activity.type === 'vulnerability_found' && <FiAlertTriangle size={16} />}
                    </div>
                    <div className='activity-content'>
                      <p>{activity.description}</p>
                      <span className='activity-time'>
                        <FiClock size={12} />
                        {formatDate(activity.timestamp)}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className='no-activity'>
                  <p>No recent activity</p>
                </div>
              )}
            </div>
          </div>

          <div className='account-card'>
            <div className='card-header'>
              <h3><FiUsers size={20} /> Account Overview</h3>
            </div>
            <div className='account-info'>
              <div className='info-item'>
                <span className='info-label'>Subscription Plan</span>
                <span className='info-value'>{user.subscriptionPlan || 'Free'}</span>
              </div>
              <div className='info-item'>
                <span className='info-label'>Company</span>
                <span className='info-value'>{user.company || 'Not specified'}</span>
              </div>
              <div className='info-item'>
                <span className='info-label'>Email</span>
                <span className='info-value'>{user.email}</span>
              </div>
              <div className='info-item'>
                <span className='info-label'>Member Since</span>
                <span className='info-value'>{formatDate(user.createdAt || new Date())}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard