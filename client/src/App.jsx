import ResetPassword from './ResetPassword'
import ForgotPassword from './ForgotPassword'
import { useState, useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom'
import {
  UserRound,
  Camera,
  FileText,
  LogOut,
  Upload,
  X,
  Download,
  Eye,
} from 'lucide-react'
import axios from 'axios'

import Login from './login'
import Register from './Register'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts'
import {
  Trash2
} from 'lucide-react'

// Convert UTC date/time to IST
function formatIST(date) {
  if (!date) return ''

  return new Date(date).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  })
}

function Dashboard() {
  const navigate = useNavigate()

  const [applications, setApplications] = useState([])
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [status, setStatus] = useState('Applied')

  const [editingId, setEditingId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [loading, setLoading] = useState(true)

  // Profile states
  const [showProfile, setShowProfile] = useState(false)
  const [profilePhoto, setProfilePhoto] = useState(
    localStorage.getItem('profilePhoto') || ''
  )
  const [resume, setResume] = useState(
    JSON.parse(localStorage.getItem('resume') || 'null')
  )

  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  // Axios configuration
  const api = axios.create({
    baseURL: 'http://localhost:5000/api/applications',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  // PIE CHART DATA
const statusData = [
  { name: 'Applied', value: applications.filter(app => app.status === 'Applied').length },
  { name: 'Interview', value: applications.filter(app => app.status === 'Interview').length },
  { name: 'Selected', value: applications.filter(app => app.status === 'Selected').length },
  { name: 'Rejected', value: applications.filter(app => app.status === 'Rejected').length },
]

// PIE CHART COLORS
const COLORS = ['#6366f1', '#f59e0b', '#22c55e', '#ef4444']

// MONTHLY APPLICATION DATA
const monthlyData = applications.reduce((result, app) => {
  const date = new Date(app.date)

  if (!isNaN(date.getTime())) {
    const month = date.toLocaleString('en-US', {
      month: 'short',
      year: 'numeric'
    })

    const existing = result.find(item => item.month === month)

    if (existing) {
      existing.applications += 1
    } else {
      result.push({
        month,
        applications: 1
      })
    }
  }

  return result
}, [])

  // Fetch applications
  useEffect(() => {
    async function fetchApplications() {
      if (!token) {
        navigate('/')
        return
      }

      try {
        const response = await api.get('/')
        setApplications(response.data)
      } catch (error) {
        console.error('Fetch Error:', error)

        if (error.response?.status === 401) {
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          navigate('/')
        } else {
          alert('Failed to load applications.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  // Upload Profile Photo
  function handlePhotoUpload(e) {
    const file = e.target.files[0]

    if (!file) return

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      alert('Please upload JPG or PNG image only.')
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Profile photo must be less than 2 MB.')
      return
    }

    const reader = new FileReader()

    reader.onloadend = () => {
      try {
        localStorage.setItem('profilePhoto', reader.result)
        setProfilePhoto(reader.result)
        alert('Profile photo uploaded successfully!')
      } catch (error) {
        alert('Unable to save photo. Try a smaller image.')
      }
    }

    reader.readAsDataURL(file)
    e.target.value = ''
  }

  // Upload Resume
  function handleResumeUpload(e) {
    const file = e.target.files[0]

    if (!file) return

    if (file.type !== 'application/pdf') {
      alert('Please upload PDF files only.')
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Resume must be less than 2 MB.')
      return
    }

    const reader = new FileReader()

    reader.onloadend = () => {
      try {
        const resumeData = {
          name: file.name,
          data: reader.result,
        }

        localStorage.setItem('resume', JSON.stringify(resumeData))
        setResume(resumeData)
        alert('Resume uploaded successfully!')
      } catch (error) {
        alert('Unable to save resume. Try a smaller PDF.')
      }
    }

    reader.readAsDataURL(file)
    e.target.value = ''
  }

  // Delete Resume
  function deleteResume() {
    if (window.confirm('Are you sure you want to delete your resume?')) {
      localStorage.removeItem('resume')
      setResume(null)
      alert('Resume deleted successfully!')
    }
  }

  // Reset Form
  function resetForm() {
    setCompany('')
    setRole('')
    setStatus('Applied')
    setEditingId(null)
  }

  // Add or Update Application
  async function addApplication(e) {
    e.preventDefault()

    if (!company.trim() || !role.trim()) {
      alert('Please enter company and role')
      return
    }

    const applicationData = {
      company: company.trim(),
      role: role.trim(),
      status,
      date: editingId
        ? applications.find((app) => app._id === editingId)?.date
        : new Date().toISOString().split('T')[0],
    }

    try {
      if (editingId !== null) {
        const response = await api.put(`/${editingId}`, applicationData)

        setApplications((prev) =>
          prev.map((app) =>
            app._id === editingId ? response.data.application : app
          )
        )

        alert('Application updated successfully!')
      } else {
        const response = await api.post('/', applicationData)

        setApplications((prev) => [
          response.data.application,
          ...prev,
        ])

        alert('Application added successfully!')
      }

      resetForm()
    } catch (error) {
      console.error('Save Error:', error)
      alert(
        error.response?.data?.message ||
        'Failed to save application.'
      )
    }
  }

  // Edit Application
  function editApplication(app) {
    setCompany(app.company)
    setRole(app.role)
    setStatus(app.status)
    setEditingId(app._id)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  // Delete Application
async function deleteApplication(id) {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this application?'
  )

  if (!confirmDelete) return

  try {
    await api.delete(`/${id}`)

    setApplications((prev) =>
      prev.filter((app) => app._id !== id)
    )

    if (editingId === id) {
      resetForm()
    }

    alert('Application deleted successfully!')
  } catch (error) {
    console.error('Delete Error:', error)
    alert(
      error.response?.data?.message ||
      'Failed to delete application.'
    )
  }
}
// Delete Account
async function deleteAccount() {
  const confirmDelete = window.confirm(
    'Are you sure you want to permanently delete your account and all applications?'
  )

  if (!confirmDelete) return

  try {
    await axios.delete(
      'http://localhost:5000/api/auth/delete-account',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('profilePhoto')
    localStorage.removeItem('resume')

    alert('Account deleted successfully!')
    navigate('/')
  } catch (error) {
    console.error('Delete Account Error:', error)
    alert(
      error.response?.data?.message ||
      'Failed to delete account.'
    )
  }
}
  // Search and Filter
  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.role.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      filterStatus === 'All' || app.status === filterStatus

    return matchesSearch && matchesStatus
  })
  // EXPORT APPLICATIONS TO CSV
const exportToCSV = () => {
  if (applications.length === 0) {
    alert('No applications available to export.')
    return
  }

  const headers = ['Company', 'Job Role', 'Application Date', 'Status']

  const rows = applications.map(app => [
    app.company,
    app.role,
    app.date,
    app.status
  ])

  const csvContent = [
    headers,
    ...rows
  ]
    .map(row =>
      row.map(value => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')
    )
    .join('\n')

  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;'
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = 'CareerTrack_Applications.csv'
  link.click()

  URL.revokeObjectURL(url)
}

  if (loading) {
    return <h2>Loading your applications...</h2>
  }

  return (
    <div>
      {/* Header */}
      <header className="dashboard-header">
        <div>
          <h1>CareerTrack</h1>
          <p>Track your job and internship applications</p>
        </div>

        {/* Profile Icon */}
        <div className="profile-container">
          <button
            type="button"
            className="profile-icon"
            onClick={() => setShowProfile(!showProfile)}
          >
            {profilePhoto ? (
              <img src={profilePhoto} alt="Profile" />
            ) : (
              <UserRound size={24} />
            )}
          </button>

          {showProfile && (
            <div className="profile-dropdown">
              <button
                type="button"
                className="profile-close"
                onClick={() => setShowProfile(false)}
              >
                <X size={18} />
              </button>

              <div className="profile-details">
                <div className="profile-avatar">
                  {profilePhoto ? (
                    <img src={profilePhoto} alt="Profile" />
                  ) : (
                    <UserRound size={35} />
                  )}
                </div>

                <h3>{user.name || 'User'}</h3>
                <p>{user.email || 'No email available'}</p>
              </div>

              <hr />

              <label className="profile-option">
                <Camera size={18} />
                Change Profile Photo
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  hidden
                  onChange={handlePhotoUpload}
                />
              </label>

              <label className="profile-option">
                <Upload size={18} />
                {resume ? 'Change Resume' : 'Add Resume'}
                <input
                  type="file"
                  accept="application/pdf"
                  hidden
                  onChange={handleResumeUpload}
                />
              </label>

              {resume && (
                <div className="resume-details">
                  <FileText size={18} />

                  <span title={resume.name}>{resume.name}</span>

                  <button
                  type="button"
  title="View Resume"
  onClick={() => {
    try {
      const base64 = resume.data.split(',')[1]
      const binary = atob(base64)
      const bytes = new Uint8Array(binary.length)

      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i)
      }

      const blob = new Blob([bytes], {
        type: 'application/pdf',
      })

      const url = URL.createObjectURL(blob)

      window.open(url, '_blank')

      setTimeout(() => {
        URL.revokeObjectURL(url)
      }, 60000)
    } catch (error) {
      alert('Unable to open resume. Please upload it again.')
      console.error(error)
    }
  }}
>
  <Eye size={17} />
</button>

                </div>
              )}

              <hr />

              <button
                type="button"
                className="profile-option logout-option"
                onClick={() => {
                  localStorage.removeItem('token')
                  localStorage.removeItem('user')
                  navigate('/')
                }}
              >
                <LogOut size={18} />
                Logout
              </button>
              <button
  type="button"
  className="profile-option delete-account-option"
  onClick={deleteAccount}
>
  <Trash2 size={18} />
  Delete Account
</button>
            </div>
          )}
        </div>
      </header>

      <main>
        {/* Statistics */}
        <section className="stats">
          <div className="stat-card">
            <h3>Total Applications</h3>
            <h2>{applications.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Applied</h3>
            <h2>
              {applications.filter((app) => app.status === 'Applied').length}
            </h2>
          </div>

          <div className="stat-card">
            <h3>Interviews</h3>
            <h2>
              {applications.filter((app) => app.status === 'Interview').length}
            </h2>
          </div>

          <div className="stat-card">
            <h3>Offers</h3>
            <h2>
              {applications.filter((app) => app.status === 'Selected').length}
            </h2>
          </div>
        </section>

        {/* Add / Edit Application */}
        <section className="form-section">
          <h2>
            {editingId !== null ? 'Edit Application' : 'Add New Application'}
          </h2>

          <form onSubmit={addApplication}>
            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />

            <input
              type="text"
              placeholder="Job Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <button type="submit">
              {editingId !== null ? 'Update Application' : 'Add Application'}
            </button>

            {editingId !== null && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </form>
        </section>
        {/* DASHBOARD CHARTS */}
<section className="charts-section">

  <div className="chart-card">
    <h3>Application Status</h3>

    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={statusData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={90}
          label
        >
          {statusData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index]}
            />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </div>

  <div className="chart-card">
    <h3>Monthly Applications</h3>

    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={monthlyData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar
          dataKey="applications"
          fill="#6366f1"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>

</section>

        {/* Applications List */}
        <section className="applications-section">
          <h2>My Applications</h2>
          <button
    type="button"
    onClick={exportToCSV}
    className="export-button"
  >
    Export CSV
  </button>
          <div className="search-filter">
            <input
              type="text"
              placeholder="Search company or job role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {filteredApplications.length === 0 ? (
            <p>No matching applications found.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
               <tr>
               <th>Company</th>
              <th>Role</th>
              <th>Status</th>
              <th>Application Date</th>
              <th>Created At (IST)</th>
              <th>Action</th>
              </tr>
              </thead>

                <tbody>
                  {filteredApplications.map((app) => (
                    <tr key={app._id}>
                      <td>{app.company}</td>
                      <td>{app.role}</td>
                      <td>{app.status}</td>
                      <td>{app.date}</td>
                     <td>{formatIST(app.createdAt)}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => editApplication(app)}
                        >
                          Edit
                        </button>{' '}

                        <button type="button"
                        className="profile-option delete-account-option"
                        onClick={deleteAccount}>
                        <Trash2 size={18} />
                        Delete Account
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/forgot-password" element={<ForgotPassword />}/>
        <Route path="/reset-password/:token" element={<ResetPassword />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
