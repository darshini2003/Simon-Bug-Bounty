import { useState, useEffect } from 'react'
import { Target, Shield, Bug, DollarSign, Plus, Trash2, Edit, AlertCircle, LayoutDashboard, Menu, X, TrendingUp, Activity, Search } from 'lucide-react'

// Get API URL from environment or use default
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [programs, setPrograms] = useState([])
  const [targets, setTargets] = useState([])
  const [vulnerabilities, setVulnerabilities] = useState([])
  const [stats, setStats] = useState({ total_programs: 0, total_targets: 0, total_vulnerabilities: 0, total_bounties: 0 })
  const [showProgramForm, setShowProgramForm] = useState(false)
  const [showTargetForm, setShowTargetForm] = useState(false)
  const [showVulnForm, setShowVulnForm] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Fetch data
  useEffect(() => {
    fetchStats()
    fetchPrograms()
    fetchTargets()
    fetchVulnerabilities()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/api/stats`)
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const fetchPrograms = async () => {
    try {
      const response = await fetch(`${API_URL}/api/programs`)
      const data = await response.json()
      setPrograms(data)
    } catch (error) {
      console.error('Error fetching programs:', error)
    }
  }

  const fetchTargets = async () => {
    try {
      const response = await fetch(`${API_URL}/api/targets`)
      const data = await response.json()
      setTargets(data)
    } catch (error) {
      console.error('Error fetching targets:', error)
    }
  }

  const fetchVulnerabilities = async () => {
    try {
      const response = await fetch(`${API_URL}/api/vulnerabilities`)
      const data = await response.json()
      setVulnerabilities(data)
    } catch (error) {
      console.error('Error fetching vulnerabilities:', error)
    }
  }

  const deleteProgram = async (id) => {
    try {
      await fetch(`${API_URL}/api/programs/${id}`, { method: 'DELETE' })
      fetchPrograms()
      fetchStats()
    } catch (error) {
      console.error('Error deleting program:', error)
    }
  }

  const deleteTarget = async (id) => {
    try {
      await fetch(`${API_URL}/api/targets/${id}`, { method: 'DELETE' })
      fetchTargets()
      fetchStats()
    } catch (error) {
      console.error('Error deleting target:', error)
    }
  }

  const deleteVulnerability = async (id) => {
    try {
      await fetch(`${API_URL}/api/vulnerabilities/${id}`, { method: 'DELETE' })
      fetchVulnerabilities()
      fetchStats()
    } catch (error) {
      console.error('Error deleting vulnerability:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950">
      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-full bg-slate-900/95 backdrop-blur-xl border-r border-cyan-500/10 transition-all duration-300 z-50 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-cyan-500/10">
            <div className="flex items-center justify-between">
              {sidebarOpen ? (
                <>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h1 className="text-lg font-bold text-white">BugHunter</h1>
                      <p className="text-xs text-cyan-400">Recon Platform</p>
                    </div>
                  </div>
                  <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-white transition">
                    <X className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <button onClick={() => setSidebarOpen(true)} className="text-gray-400 hover:text-white transition mx-auto">
                  <Menu className="w-6 h-6" />
                </button>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            <NavItem
              icon={<LayoutDashboard className="w-5 h-5" />}
              label="Dashboard"
              active={activeTab === 'dashboard'}
              onClick={() => setActiveTab('dashboard')}
              collapsed={!sidebarOpen}
            />
            <NavItem
              icon={<Shield className="w-5 h-5" />}
              label="Programs"
              active={activeTab === 'programs'}
              onClick={() => setActiveTab('programs')}
              collapsed={!sidebarOpen}
            />
            <NavItem
              icon={<Target className="w-5 h-5" />}
              label="Targets"
              active={activeTab === 'targets'}
              onClick={() => setActiveTab('targets')}
              collapsed={!sidebarOpen}
            />
            <NavItem
              icon={<Bug className="w-5 h-5" />}
              label="Vulnerabilities"
              active={activeTab === 'vulnerabilities'}
              onClick={() => setActiveTab('vulnerabilities')}
              collapsed={!sidebarOpen}
            />
          </nav>

          {/* Footer */}
          {sidebarOpen && (
            <div className="p-4 border-t border-cyan-500/10">
              <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg p-3 border border-cyan-500/20">
                <p className="text-xs text-gray-400 mb-1">Total Earnings</p>
                <p className="text-xl font-bold text-white">${stats.total_bounties.toFixed(2)}</p>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Top Bar */}
        <header className="bg-slate-900/50 backdrop-blur-xl border-b border-cyan-500/10 sticky top-0 z-40">
          <div className="px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {activeTab === 'dashboard' && 'Dashboard Overview'}
                  {activeTab === 'programs' && 'Bug Bounty Programs'}
                  {activeTab === 'targets' && 'Reconnaissance Targets'}
                  {activeTab === 'vulnerabilities' && 'Vulnerability Reports'}
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                  {activeTab === 'dashboard' && 'Monitor your bug bounty activities and statistics'}
                  {activeTab === 'programs' && 'Manage your active bug bounty programs'}
                  {activeTab === 'targets' && 'Track and organize your recon targets'}
                  {activeTab === 'vulnerabilities' && 'Document and manage discovered vulnerabilities'}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="bg-slate-800/50 border border-cyan-500/20 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition"
                  />
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  SK
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-8">
          {activeTab === 'dashboard' && (
            <Dashboard stats={stats} vulnerabilities={vulnerabilities} />
          )}
          {activeTab === 'programs' && (
            <Programs
              programs={programs}
              onDelete={deleteProgram}
              onRefresh={fetchPrograms}
              showForm={showProgramForm}
              setShowForm={setShowProgramForm}
            />
          )}
          {activeTab === 'targets' && (
            <Targets
              targets={targets}
              programs={programs}
              onDelete={deleteTarget}
              onRefresh={fetchTargets}
              showForm={showTargetForm}
              setShowForm={setShowTargetForm}
            />
          )}
          {activeTab === 'vulnerabilities' && (
            <Vulnerabilities
              vulnerabilities={vulnerabilities}
              targets={targets}
              onDelete={deleteVulnerability}
              onRefresh={fetchVulnerabilities}
              showForm={showVulnForm}
              setShowForm={setShowVulnForm}
            />
          )}
        </main>
      </div>
    </div>
  )
}

function NavItem({ icon, label, active, onClick, collapsed }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        active
          ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-white shadow-lg shadow-cyan-500/10'
          : 'text-gray-400 hover:text-white hover:bg-slate-800/50'
      }`}
    >
      <span className={active ? 'text-cyan-400' : ''}>{icon}</span>
      {!collapsed && <span className="font-medium">{label}</span>}
    </button>
  )
}

function Dashboard({ stats, vulnerabilities }) {
  const recentVulns = vulnerabilities.slice(-5).reverse()
  
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<Shield className="w-6 h-6" />}
          title="Active Programs"
          value={stats.total_programs}
          trend="+12%"
          color="cyan"
        />
        <StatCard
          icon={<Target className="w-6 h-6" />}
          title="Recon Targets"
          value={stats.total_targets}
          trend="+8%"
          color="blue"
        />
        <StatCard
          icon={<Bug className="w-6 h-6" />}
          title="Vulnerabilities"
          value={stats.total_vulnerabilities}
          trend="+23%"
          color="purple"
        />
        <StatCard
          icon={<DollarSign className="w-6 h-6" />}
          title="Total Earnings"
          value={`$${stats.total_bounties.toFixed(2)}`}
          trend="+15%"
          color="green"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              <span>Recent Vulnerabilities</span>
            </h3>
          </div>
          <div className="space-y-3">
            {recentVulns.length > 0 ? recentVulns.map((vuln) => (
              <div key={vuln.id} className="bg-slate-800/50 rounded-lg p-4 border border-cyan-500/10 hover:border-cyan-500/30 transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-white font-medium">{vuln.title}</p>
                    <p className="text-sm text-gray-400 mt-1">{vuln.vulnerability_type}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getSeverityBadge(vuln.severity)}`}>
                    {vuln.severity}
                  </span>
                </div>
              </div>
            )) : (
              <p className="text-gray-400 text-center py-8">No vulnerabilities yet</p>
            )}
          </div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              <span>Quick Stats</span>
            </h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-cyan-500/10">
              <span className="text-gray-400">Critical Findings</span>
              <span className="text-2xl font-bold text-red-400">
                {vulnerabilities.filter(v => v.severity === 'critical').length}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-cyan-500/10">
              <span className="text-gray-400">High Severity</span>
              <span className="text-2xl font-bold text-orange-400">
                {vulnerabilities.filter(v => v.severity === 'high').length}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-cyan-500/10">
              <span className="text-gray-400">Resolved</span>
              <span className="text-2xl font-bold text-green-400">
                {vulnerabilities.filter(v => v.status === 'resolved').length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function getSeverityBadge(severity) {
  const badges = {
    critical: 'bg-red-500/20 text-red-400 border border-red-500/30',
    high: 'bg-orange-500/20 text-orange-400 border border-orange-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
    low: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    info: 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
  }
  return badges[severity] || badges.medium
}

function StatCard({ icon, title, value, trend, color }) {
  const colorClasses = {
    cyan: 'from-cyan-500/10 to-cyan-600/10 border-cyan-500/20 hover:border-cyan-500/40',
    blue: 'from-blue-500/10 to-blue-600/10 border-blue-500/20 hover:border-blue-500/40',
    purple: 'from-purple-500/10 to-purple-600/10 border-purple-500/20 hover:border-purple-500/40',
    green: 'from-green-500/10 to-green-600/10 border-green-500/20 hover:border-green-500/40',
  }

  const iconColorClasses = {
    cyan: 'bg-cyan-500/20 text-cyan-400',
    blue: 'bg-blue-500/20 text-blue-400',
    purple: 'bg-purple-500/20 text-purple-400',
    green: 'bg-green-500/20 text-green-400',
  }

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} backdrop-blur-xl border rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${iconColorClasses[color]} group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        {trend && (
          <span className="text-green-400 text-sm font-semibold flex items-center">
            <TrendingUp className="w-4 h-4 mr-1" />
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-gray-400 text-sm mb-2">{title}</p>
        <p className="text-3xl font-bold text-white">{value}</p>
      </div>
    </div>
  )
}

function Programs({ programs, onDelete, onRefresh, showForm, setShowForm }) {
  const [formData, setFormData] = useState({
    name: '',
    platform: '',
    scope: '',
    max_bounty: '',
    status: 'active'
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await fetch(`${API_URL}/api/programs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          max_bounty: formData.max_bounty ? parseFloat(formData.max_bounty) : null
        })
      })
      setFormData({ name: '', platform: '', scope: '', max_bounty: '', status: 'active' })
      setShowForm(false)
      onRefresh()
    } catch (error) {
      console.error('Error creating program:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40"
        >
          <Plus className="w-5 h-5" />
          <span className="font-semibold">New Program</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-6 mb-6">
          <h3 className="text-xl font-bold text-white mb-4">Create New Program</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Program Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition"
              required
            />
            <input
              type="text"
              placeholder="Platform (e.g., HackerOne, Bugcrowd)"
              value={formData.platform}
              onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition"
              required
            />
            <input
              type="text"
              placeholder="Scope"
              value={formData.scope}
              onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition"
            />
            <input
              type="number"
              placeholder="Max Bounty ($)"
              value={formData.max_bounty}
              onChange={(e) => setFormData({ ...formData, max_bounty: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition"
            />
          </div>
          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-xl transition font-medium shadow-lg shadow-cyan-500/20"
            >
              Create Program
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {programs.map((program) => (
          <div key={program.id} className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/10 rounded-2xl p-6 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-cyan-500/20 rounded-lg">
                  <Shield className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition">{program.name}</h3>
              </div>
              <button
                onClick={() => onDelete(program.id)}
                className="text-gray-400 hover:text-red-400 transition p-2 hover:bg-red-500/10 rounded-lg"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between py-2 border-b border-cyan-500/10">
                <span className="text-gray-400 text-sm">Platform</span>
                <span className="text-white font-medium">{program.platform}</span>
              </div>
              {program.scope && (
                <div className="flex items-center justify-between py-2 border-b border-cyan-500/10">
                  <span className="text-gray-400 text-sm">Scope</span>
                  <span className="text-white font-medium text-sm">{program.scope}</span>
                </div>
              )}
              {program.max_bounty && (
                <div className="flex items-center justify-between py-2 border-b border-cyan-500/10">
                  <span className="text-gray-400 text-sm">Max Bounty</span>
                  <span className="text-green-400 font-bold">${program.max_bounty}</span>
                </div>
              )}
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-400 text-sm">Status</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-semibold border border-green-500/30">
                  {program.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Targets({ targets, programs, onDelete, onRefresh, showForm, setShowForm }) {
  const [formData, setFormData] = useState({
    program_id: '',
    domain: '',
    ip_address: '',
    tech_stack: '',
    notes: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await fetch(`${API_URL}/api/targets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          program_id: parseInt(formData.program_id)
        })
      })
      setFormData({ program_id: '', domain: '', ip_address: '', tech_stack: '', notes: '' })
      setShowForm(false)
      onRefresh()
    } catch (error) {
      console.error('Error creating target:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40"
        >
          <Plus className="w-5 h-5" />
          <span className="font-semibold">New Target</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-6 mb-6">
          <h3 className="text-xl font-bold text-white mb-4">Add Recon Target</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={formData.program_id}
              onChange={(e) => setFormData({ ...formData, program_id: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition"
              required
            >
              <option value="">Select Program</option>
              {programs.map((program) => (
                <option key={program.id} value={program.id}>{program.name}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Domain (e.g., example.com)"
              value={formData.domain}
              onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition"
              required
            />
            <input
              type="text"
              placeholder="IP Address"
              value={formData.ip_address}
              onChange={(e) => setFormData({ ...formData, ip_address: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition"
            />
            <input
              type="text"
              placeholder="Tech Stack"
              value={formData.tech_stack}
              onChange={(e) => setFormData({ ...formData, tech_stack: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition"
            />
            <textarea
              placeholder="Notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 md:col-span-2 focus:outline-none focus:border-cyan-500/50 transition"
              rows="3"
            />
          </div>
          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-xl transition font-medium shadow-lg shadow-cyan-500/20"
            >
              Add Target
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {targets.map((target) => {
          const program = programs.find(p => p.id === target.program_id)
          return (
            <div key={target.id} className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/10 rounded-2xl p-6 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Target className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition">{target.domain}</h3>
                </div>
                <button
                  onClick={() => onDelete(target.id)}
                  className="text-gray-400 hover:text-red-400 transition p-2 hover:bg-red-500/10 rounded-lg"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-2.5">
                {program && (
                  <div className="flex items-center justify-between py-2 border-b border-cyan-500/10">
                    <span className="text-gray-400 text-sm">Program</span>
                    <span className="text-white font-medium text-sm">{program.name}</span>
                  </div>
                )}
                {target.ip_address && (
                  <div className="flex items-center justify-between py-2 border-b border-cyan-500/10">
                    <span className="text-gray-400 text-sm">IP Address</span>
                    <span className="text-cyan-400 font-mono text-sm">{target.ip_address}</span>
                  </div>
                )}
                {target.tech_stack && (
                  <div className="flex items-center justify-between py-2 border-b border-cyan-500/10">
                    <span className="text-gray-400 text-sm">Tech Stack</span>
                    <span className="text-white font-medium text-sm">{target.tech_stack}</span>
                  </div>
                )}
                {target.notes && (
                  <div className="py-2">
                    <span className="text-gray-400 text-sm block mb-1">Notes</span>
                    <p className="text-white text-sm">{target.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Vulnerabilities({ vulnerabilities, targets, onDelete, onRefresh, showForm, setShowForm }) {
  const [formData, setFormData] = useState({
    target_id: '',
    title: '',
    severity: 'medium',
    vulnerability_type: '',
    description: '',
    status: 'draft',
    bounty_amount: '',
    reported_at: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await fetch(`${API_URL}/api/vulnerabilities`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          target_id: parseInt(formData.target_id),
          bounty_amount: formData.bounty_amount ? parseFloat(formData.bounty_amount) : null
        })
      })
      setFormData({
        target_id: '',
        title: '',
        severity: 'medium',
        vulnerability_type: '',
        description: '',
        status: 'draft',
        bounty_amount: '',
        reported_at: ''
      })
      setShowForm(false)
      onRefresh()
    } catch (error) {
      console.error('Error creating vulnerability:', error)
    }
  }

  const getSeverityColor = (severity) => {
    const colors = {
      critical: 'text-red-500',
      high: 'text-orange-500',
      medium: 'text-yellow-500',
      low: 'text-blue-500',
      info: 'text-gray-500'
    }
    return colors[severity] || colors.medium
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40"
        >
          <Plus className="w-5 h-5" />
          <span className="font-semibold">Report Vulnerability</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-6 mb-6">
          <h3 className="text-xl font-bold text-white mb-4">Document Vulnerability</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={formData.target_id}
              onChange={(e) => setFormData({ ...formData, target_id: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition"
              required
            >
              <option value="">Select Target</option>
              {targets.map((target) => (
                <option key={target.id} value={target.id}>{target.domain}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Vulnerability Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition"
              required
            />
            <select
              value={formData.severity}
              onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition"
              required
            >
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
              <option value="info">Info</option>
            </select>
            <input
              type="text"
              placeholder="Type (e.g., XSS, SQLi, IDOR)"
              value={formData.vulnerability_type}
              onChange={(e) => setFormData({ ...formData, vulnerability_type: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition"
              required
            />
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition"
            >
              <option value="draft">Draft</option>
              <option value="reported">Reported</option>
              <option value="triaged">Triaged</option>
              <option value="resolved">Resolved</option>
              <option value="duplicate">Duplicate</option>
            </select>
            <input
              type="number"
              placeholder="Bounty Amount ($)"
              value={formData.bounty_amount}
              onChange={(e) => setFormData({ ...formData, bounty_amount: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition"
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="bg-slate-800/50 border border-cyan-500/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 md:col-span-2 focus:outline-none focus:border-cyan-500/50 transition"
              rows="4"
            />
          </div>
          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-xl transition font-medium shadow-lg shadow-cyan-500/20"
            >
              Save Vulnerability
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {vulnerabilities.map((vuln) => {
          const target = targets.find(t => t.id === vuln.target_id)
          return (
            <div key={vuln.id} className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/10 rounded-2xl p-6 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`p-2 rounded-lg ${vuln.severity === 'critical' ? 'bg-red-500/20' : vuln.severity === 'high' ? 'bg-orange-500/20' : vuln.severity === 'medium' ? 'bg-yellow-500/20' : 'bg-blue-500/20'}`}>
                      <AlertCircle className={`w-5 h-5 ${getSeverityColor(vuln.severity)}`} />
                    </div>
                    <h3 className="text-xl font-bold text-white">{vuln.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getSeverityBadge(vuln.severity)}`}>
                      {vuln.severity.toUpperCase()}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    {target && (
                      <div className="flex flex-col">
                        <span className="text-gray-400 text-sm mb-1">Target</span>
                        <span className="text-white font-medium">{target.domain}</span>
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="text-gray-400 text-sm mb-1">Type</span>
                      <span className="text-cyan-400 font-medium">{vuln.vulnerability_type}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-400 text-sm mb-1">Status</span>
                      <span className={`font-medium ${vuln.status === 'resolved' ? 'text-green-400' : vuln.status === 'reported' ? 'text-blue-400' : 'text-gray-400'}`}>
                        {vuln.status}
                      </span>
                    </div>
                    {vuln.bounty_amount && (
                      <div className="flex flex-col">
                        <span className="text-gray-400 text-sm mb-1">Bounty</span>
                        <span className="text-green-400 font-bold">${vuln.bounty_amount}</span>
                      </div>
                    )}
                  </div>
                  {vuln.description && (
                    <div className="bg-slate-800/30 rounded-lg p-4 border border-cyan-500/10">
                      <p className="text-gray-300 text-sm leading-relaxed">{vuln.description}</p>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => onDelete(vuln.id)}
                  className="text-gray-400 hover:text-red-400 transition p-2 hover:bg-red-500/10 rounded-lg ml-4"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default App
