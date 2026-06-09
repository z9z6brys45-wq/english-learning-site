import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, BookOpen, Heart, Mic, Brain, MessageCircle, User, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { LoginModal } from '../auth/LoginModal';

const navItems = [
  { to: '/', label: 'Home', icon: null },
  { to: '/topics', label: 'Topics', icon: BookOpen },
  { to: '/speak', label: 'Speak', icon: MessageCircle },
  { to: '/practice', label: 'Practice', icon: Brain },
  { to: '/favorites', label: 'Favorites', icon: Heart },
  { to: '/phonetics', label: 'Sounds', icon: Mic },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-lg transition-shadow">
            S
          </div>
          <span className="text-xl font-bold text-text-dark">
            Speak<span className="text-primary">Up</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  isActive ? 'bg-accent/10 text-accent' : 'text-text-muted hover:text-text-dark hover:bg-gray-50'
                }`
              }
            >
              {item.icon && <item.icon size={16} />}
              {item.label}
            </NavLink>
          ))}

          {/* Auth button */}
          {user ? (
            <div className="flex items-center gap-2 ml-2 pl-2 border-l border-gray-200">
              <span className="text-xs text-text-muted truncate max-w-[120px]">{user.email}</span>
              <button onClick={() => signOut()} className="p-2 rounded-lg text-text-muted hover:text-red-500 hover:bg-red-50 transition-colors" title="Sign out">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setLoginOpen(true)}
              className="ml-2 px-4 py-2 rounded-lg text-sm font-medium bg-accent/10 text-accent hover:bg-accent/20 transition-colors flex items-center gap-2"
            >
              <User size={16} />
              Sign In
            </button>
          )}
        </nav>

        {/* Mobile menu button */}
        <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 text-text-dark" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1 animate-fade-in-up">
          {navItems.map(item => (
            <NavLink
              key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-accent/10 text-accent' : 'text-text-muted hover:text-text-dark hover:bg-gray-50'
                }`
              }
            >
              {item.icon && <item.icon size={18} />}
              {item.label}
            </NavLink>
          ))}
          {user ? (
            <button onClick={() => { signOut(); setMobileOpen(false); }} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-text-muted hover:text-red-500 w-full text-left">
              <LogOut size={18} /> Sign Out ({user.email})
            </button>
          ) : (
            <button onClick={() => { setLoginOpen(true); setMobileOpen(false); }} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-accent w-full text-left">
              <User size={18} /> Sign In / Sign Up
            </button>
          )}
        </nav>
      )}

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </header>
  );
}
