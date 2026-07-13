import {ChartLine, CodeXml, FolderOpenDot, Home, Medal, Settings, Users} from "lucide-react";
import logo from "@/assets/logo.png";

// All nav item keys the sidebar knows about.
// Pass one of these as `activePage` to highlight it.
export type NavPage =
  | 'home'
  | 'learning'
  | 'projects'
  | 'roadmap'
  | 'community'
  | 'achievements'
  | 'settings'

interface SidebarProps {
  activePage: NavPage
}

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const c = active ? '#3567F8' : '#8B93B4'
  switch (name) {
    case 'home':
      return <Home size={16} color={c} strokeWidth={1.5} />
    case 'learning':
      return <CodeXml size={16} color={c} strokeWidth={1.5}/>
    case 'projects':
      return <FolderOpenDot size={16} color={c} strokeWidth={1.5}/>
    case 'roadmap':
      return <ChartLine size={16} color={c} strokeWidth={1.5}/>
    case 'community':
      return <Users size={16} color={c} strokeWidth={1.5}/>
    case 'achievements':
      return <Medal size={16} color={c} strokeWidth={1.5}/>
    case 'settings':
      return <Settings size={16} color={c} strokeWidth={1.5}/>
    default:
      return null
  }
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ text }: { text: string }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 600, color: '#9BA3BE', letterSpacing: '0.08em', padding: '4px 10px 8px' }}>
      {text}
    </div>
  )
}

function NavItem({ id, label, badge, activePage }: { id: NavPage; label: string; badge?: number; activePage: NavPage }) {
  const active = id === activePage
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '7px 10px', borderRadius: 8,
      background: active ? '#EEF3FF' : 'transparent',
      cursor: 'pointer', marginBottom: 2,
    }}>
      <NavIcon name={id} active={active} />
      <span style={{ fontSize: 13, fontWeight: active ? 600 : 400, color: active ? '#3567F8' : '#4B5577', flex: 1 }}>
        {label}
      </span>
      {badge !== undefined && (
        <div style={{ background: '#E8EAF4', borderRadius: 10, padding: '1px 7px', fontSize: 11, fontWeight: 600, color: '#6B7394' }}>
          {badge}
        </div>
      )}
    </div>
  )
}

function QuickAction({ label }: { label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', borderRadius: 8, cursor: 'pointer', marginBottom: 2 }}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#9BA3BE" strokeWidth="1.5">
        <path d="M7 2v10M2 7h10" />
      </svg>
      <span style={{ fontSize: 13, color: '#6B7394' }}>{label}</span>
    </div>
  )
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────

export default function Sidebar({ activePage }: SidebarProps) {
  return (
    <aside style={{ width: 220, background: '#fff', borderRight: '1px solid #E4E6F0', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>

      {/* Logo */}
      <div style={{ padding: '18px 16px 14px', borderBottom: '1px solid #E4E6F0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src={logo} alt={'App Logo'} width={50}/>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#0F1228', lineHeight: 1.2 }}>DevForge</div>
            <div style={{ fontSize: 11, color: '#8B93B4' }}>Learning Hub</div>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav style={{ padding: '12px 10px', flex: 1, overflowY: 'auto' }}>
        <SectionLabel text="WORKSPACE" />
        <NavItem id="home"         label="Home"         activePage={activePage} />
        <NavItem id="learning"     label="Learning"     activePage={activePage} badge={3} />
        <NavItem id="projects"     label="Projects"     activePage={activePage} />
        <NavItem id="roadmap"      label="Roadmap"      activePage={activePage} />
        <NavItem id="community"    label="Community"    activePage={activePage} />
        <NavItem id="achievements" label="Achievements" activePage={activePage} />

        <div style={{ marginTop: 8 }}>
          <SectionLabel text="QUICK ACTIONS" />
        </div>
        <QuickAction label="New technology" />
        <QuickAction label="New project" />
      </nav>

      {/* Bottom */}
      <div style={{ padding: '8px 10px 14px', borderTop: '1px solid #E4E6F0' }}>
        <NavItem id="settings" label="Settings" activePage={activePage} />
      </div>

    </aside>
  )
}
