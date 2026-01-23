import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LayoutDashboard, FileText, User, LogOut, BrainCircuit, BookOpen, X } from 'lucide-react'

const Sidebar = ({ isSidebarOpen, toggleSidebar }) => {

  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navLinks = [
    { to: '/dashboard', icon: LayoutDashboard, text: 'Dashboard' },
    { to: '/documents', icon: FileText, text: 'Documents' },
    { to: '/flashcards', icon: BookOpen, text: 'Flashcards' },
    { to: '/profile', icon: User, text: 'Profile' },
  ]

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/30 z-40 md:hidden transition-opacity duration-300 ${
          isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleSidebar}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 min-h-screen w-64 bg-white/90 backdrop-blur-lg border-r border-slate-200/60 z-50 md:relative md:translate-x-0 transition-transform duration-300 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 h-16 border-slate-200/60">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 px-2 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 shadow-md shadow-emerald-500/20">
                <BrainCircuit size={18} className="text-white" />
            </div>
            <h1 className="font-bold text-sm">Online Learning Management System</h1>
        </div>

          <button onClick={toggleSidebar} className="md:hidden text-slate-500 hover:text-slate-800">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-1.5 overflow-y-auto">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={toggleSidebar}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition ${
                  isActive
                    ? 'bg-emerald-500 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`
              }
            >
              <link.icon size={18} />
              {link.text}
            </NavLink>
          ))}
        </nav>
        <div className='px-3 py-4 border-t border-slate-200/60'>
            {/* Logout */}
            <button
              onClick={handleLogout}
              className="mt-4 flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg w-full"
            >
              <LogOut size={18} strokeWidth={2.5} className='transition-transform duration-200 group-hover:scale-110' />
              Logout
            </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
