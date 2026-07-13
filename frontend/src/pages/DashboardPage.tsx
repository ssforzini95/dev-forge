import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

interface AuthUser {
  name: string
  email: string
  token: string
}

// ─── Page-local helpers ───────────────────────────────────────────────────────

function FlameIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M9 16c-3.3 0-6-2.5-6-5.5 0-1.8.9-3.4 2-4.5.1 1 .6 2 1.3 2.5C6.2 6 7 3.5 8 2c0 0 2.5 2 2.5 4.5.6-.5 1-1.5 1-2.5 1.5 1.5 2.5 3.5 2.5 5.5C14 13.5 11.3 16 9 16Z" fill="#F97316" />
    </svg>
  )
}

// ─── Card wrapper ────────────────────────────────────────────────────────────

function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E4E6F0', ...style }}>
      {children}
    </div>
  )
}

// ─── Main page ───────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const navigate = useNavigate()
  const [user, setUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('lh_auth')
      if (!raw) { navigate('/login'); return }
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(JSON.parse(raw))
    } catch {
      navigate('/login')
    }
  }, [navigate])

  if (!user) return null

  const parts = user.name.trim().split(' ')
  const firstName = parts[0]
  const initials = parts.map(p => p[0]).slice(0, 2).join('')

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#F0F1F7', fontFamily: 'Geist, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif', color: '#0F1228' }}>

      <Sidebar activePage="home" />

      {/* ── Right side ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {/* Top bar */}
        <header style={{ background: '#fff', borderBottom: '1px solid #E4E6F0', height: 54, display: 'flex', alignItems: 'center', padding: '0 24px', gap: 16, flexShrink: 0 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: '#0F1228', flexShrink: 0 }}>Home</span>

          {/* Search */}
          <div style={{ flex: 1, maxWidth: 420, margin: '0 auto', position: 'relative' }}>
            <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9BA3BE', pointerEvents: 'none' }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="6" cy="6" r="4" /><path d="m9.5 9.5 2 2" />
              </svg>
            </div>
            <input
              readOnly
              placeholder="Search technologies, projects, pages..."
              style={{ width: '100%', height: 34, borderRadius: 20, border: '1px solid #E4E6F0', background: '#F7F8FC', paddingLeft: 34, paddingRight: 34, fontSize: 13, color: '#0F1228', outline: 'none', boxSizing: 'border-box', cursor: 'default' }}
            />
            <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: '#E8EAF4', borderRadius: 4, padding: '0px 6px', fontSize: 11, color: '#8B93B4', lineHeight: '18px' }}>/</div>
          </div>

          {/* Bell + user */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <button style={{ width: 34, height: 34, borderRadius: 8, border: '1px solid #E4E6F0', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#6B7394' }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M8 2a4 4 0 0 0-4 4c0 2.5-.6 3.5-1.5 4.5h11C12.6 9.5 12 8.5 12 6a4 4 0 0 0-4-4Z" /><path d="M9.5 13.5a1.5 1.5 0 0 1-3 0" />
              </svg>
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#1A2E70', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                {initials}
              </div>
              <div style={{ lineHeight: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#0F1228' }}>{user.name}</div>
                <div style={{ fontSize: 11, color: '#8B93B4', marginTop: 2 }}>9h / week</div>
              </div>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#9BA3BE" strokeWidth="1.5">
                <path d="m2.5 4.5 3.5 3 3.5-3" />
              </svg>
            </div>
          </div>
        </header>

        {/* Main scrollable area */}
        <main style={{ flex: 1, overflowY: 'auto', padding: '28px 32px' }}>

          {/* Page header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#3567F8', letterSpacing: '0.07em', marginBottom: 6 }}>SUNDAY · MAY 24 2026</div>
              <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, color: '#0F1228', lineHeight: 1.2 }}>Welcome back, {firstName}.</h1>
              <p style={{ margin: '6px 0 0', fontSize: 13.5, color: '#6B7394' }}>
                You're nine days into your streak. Week 4 of React is in progress — keep going.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexShrink: 0, marginTop: 4 }}>
              <button style={{ height: 36, padding: '0 14px', borderRadius: 8, border: '1px solid #E4E6F0', background: '#fff', fontSize: 13, fontWeight: 500, color: '#0F1228', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="6.5" cy="6.5" r="5" /><path d="M4.5 6.5h4M6.5 4.5v4" />
                </svg>
                Community
              </button>
              <button style={{ height: 36, padding: '0 14px', borderRadius: 8, border: 'none', background: '#3567F8', fontSize: 13, fontWeight: 600, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <polygon points="2,1.5 10,6 2,10.5" />
                </svg>
                Resume week · 4
              </button>
            </div>
          </div>

          {/* Currently Learning */}
          <Card style={{ padding: '20px 24px', marginBottom: 14, display: 'flex', gap: 0 }}>
            <div style={{ flex: 1, paddingRight: 24 }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: '#9BA3BE', letterSpacing: '0.08em', marginBottom: 10 }}>CURRENTLY LEARNING</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 4 }}>
                <span style={{ fontSize: 22, fontWeight: 700, color: '#0F1228' }}>React</span>
                <span style={{ fontSize: 13, color: '#8B93B4' }}>· week 4 of 16</span>
              </div>
              <p style={{ margin: '0 0 14px', fontSize: 13, color: '#6B7394' }}>
                React — components &amp; JSX.{' '}
                <span style={{ color: '#D97706', fontWeight: 500 }}>10h estimated this week.</span>
              </p>
              <div style={{ height: 6, background: '#E8EAF4', borderRadius: 99, marginBottom: 9 }}>
                <div style={{ width: '24%', height: '100%', background: '#3567F8', borderRadius: 99 }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#8B93B4' }}>
                <span>24% complete · est. finish Jun 8</span>
                <span style={{ color: '#3567F8', cursor: 'pointer' }}>Open plan →</span>
              </div>
            </div>
            {/* This week checklist */}
            <div style={{ width: 190, flexShrink: 0, borderLeft: '1px solid #E4E6F0', paddingLeft: 24 }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: '#9BA3BE', letterSpacing: '0.08em', marginBottom: 12 }}>THIS WEEK</div>
              {[
                { label: '3 of 5 exercises', dot: '#22C55E', active: true },
                { label: '2 resources to read', dot: '#3567F8', active: true },
                { label: 'Mini-project: v0', dot: '#D1D5E8', active: false },
                { label: 'Checkpoint quiz', dot: '#D1D5E8', active: false },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 9 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.dot, flexShrink: 0 }} />
                  <span style={{ fontSize: 12.5, color: item.active ? '#0F1228' : '#9BA3BE' }}>{item.label}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 14 }}>

            <Card style={{ padding: '20px 24px' }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: '#9BA3BE', letterSpacing: '0.08em', marginBottom: 12 }}>STREAK</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <span style={{ fontSize: 46, fontWeight: 700, color: '#0F1228', lineHeight: 1 }}>9</span>
                <span style={{ fontSize: 15, color: '#8B93B4', marginTop: 10 }}>days</span>
                <div style={{ marginTop: 8 }}><FlameIcon /></div>
              </div>
              <div style={{ fontSize: 12.5, color: '#8B93B4' }}>Longest: 22 · don't break the chain.</div>
            </Card>

            <Card style={{ padding: '20px 24px' }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: '#9BA3BE', letterSpacing: '0.08em', marginBottom: 12 }}>HOURS THIS WEEK</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 14 }}>
                <span style={{ fontSize: 46, fontWeight: 700, color: '#0F1228', lineHeight: 1 }}>6.2</span>
                <span style={{ fontSize: 15, color: '#8B93B4' }}>/ 9</span>
              </div>
              <div style={{ height: 4, background: '#E8EAF4', borderRadius: 99 }}>
                <div style={{ width: `${(6.2 / 9) * 100}%`, height: '100%', background: '#3567F8', borderRadius: 99 }} />
              </div>
            </Card>

            <Card style={{ padding: '20px 24px' }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: '#9BA3BE', letterSpacing: '0.08em', marginBottom: 12 }}>ACTIVE PROJECTS</div>
              <div style={{ fontSize: 46, fontWeight: 700, color: '#0F1228', lineHeight: 1, marginBottom: 12 }}>3</div>
              <div style={{ fontSize: 12.5, color: '#8B93B4' }}>2 linked to React.</div>
            </Card>
          </div>

          {/* Bottom row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 14 }}>

            {/* Up next */}
            <Card style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: '#9BA3BE', letterSpacing: '0.08em' }}>UP NEXT</div>
                <span style={{ fontSize: 12, color: '#3567F8', cursor: 'pointer' }}>Open week →</span>
              </div>
              <div style={{ fontSize: 17, fontWeight: 700, color: '#0F1228', marginBottom: 4 }}>Your week 4 queue</div>
              {[
                { type: 'Article', title: 'Thinking in components', sub: 'Original essay', time: '22 min' },
                { type: 'Video', title: 'Walkthrough: rebuilding a card grid', sub: 'Curated by hub', time: '32 min' },
                { type: 'Exercise', title: 'Build a <Card /> that accepts title, image and children', sub: 'Week 4 · exercise 2', time: '~40 min' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderTop: '1px solid #F0F1F7' }}>
                  <div style={{ padding: '3px 10px', borderRadius: 6, background: '#F0F2F7', fontSize: 11, fontWeight: 600, color: '#6B7394', flexShrink: 0 }}>
                    {item.type}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#0F1228', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: '#8B93B4' }}>{item.sub}</div>
                  </div>
                  <div style={{ fontSize: 12, color: '#8B93B4', flexShrink: 0 }}>{item.time}</div>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#C0C7DE" strokeWidth="1.5">
                    <path d="m5 3 4 4-4 4" />
                  </svg>
                </div>
              ))}
            </Card>

            {/* Active goals */}
            <Card style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: '#9BA3BE', letterSpacing: '0.08em' }}>ACTIVE GOALS</div>
                <span style={{ fontSize: 12, color: '#3567F8', cursor: 'pointer' }}>Manage →</span>
              </div>
              {[
                { goal: 'Ship a portfolio-grade React app by end of summer', date: 'Aug 30', progress: 28 },
                { goal: 'Be comfortable enough to interview for a frontend role', date: 'Oct 15', progress: 12 },
                { goal: 'Replace the Kiln Notes spreadsheet for...', date: 'Jun 12', progress: 5 },
              ].map((item, i) => (
                <div key={i} style={{ marginBottom: i < 2 ? 20 : 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 7 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#0F1228', flex: 1, paddingRight: 12, lineHeight: 1.45 }}>{item.goal}</div>
                    <div style={{ fontSize: 12, color: '#8B93B4', flexShrink: 0, marginTop: 1 }}>{item.date}</div>
                  </div>
                  <div style={{ height: 3, background: '#E8EAF4', borderRadius: 99, marginBottom: 5 }}>
                    <div style={{ width: `${item.progress}%`, height: '100%', background: '#3567F8', borderRadius: 99 }} />
                  </div>
                  <div style={{ fontSize: 11, color: '#8B93B4' }}>{item.progress}% · on track</div>
                </div>
              ))}
            </Card>

          </div>
        </main>
      </div>
    </div>
  )
}
