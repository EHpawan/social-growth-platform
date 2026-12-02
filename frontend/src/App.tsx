const roles = [
  { name: "Customer", description: "Discover services, launch campaigns and track orders.", icon: "◈" },
  { name: "Reseller", description: "Manage clients, set margins and monitor commissions.", icon: "⌘" },
  { name: "Provider", description: "Receive assigned work, submit evidence and track payouts.", icon: "◎" },
  { name: "Administrator", description: "Manage users, services, compliance and operations.", icon: "⬡" },
];

export default function App() {
  return <main className="shell">
    <nav className="topbar"><div className="brand-mark">SG</div><div className="brand-copy"><strong>Social Growth</strong><span>PLATFORM FOUNDATION</span></div><span className="environment">DEVELOPMENT</span></nav>
    <section className="hero"><p className="eyebrow">MARKETING OPERATIONS · BUILT FOR SCALE</p><h1>One platform.<br/><em>Four ways to work.</em></h1><p className="intro">A dedicated workspace for customers, resellers, service providers and administrators. This independent product is being built from a clean foundation.</p><div className="status-line"><span className="pulse"/> FOUNDATION INITIALIZED</div></section>
    <section className="role-grid" aria-label="Platform roles">{roles.map((role, i) => <article className="role-card" key={role.name}><div className="role-top"><span className="role-icon">{role.icon}</span><span>0{i+1}</span></div><h2>{role.name}</h2><p>{role.description}</p><span className="coming-soon">DASHBOARD IN DEVELOPMENT</span></article>)}</section>
    <footer><span>Independent project · API v0.1.0</span><span>Legitimate, permission-based growth workflows</span></footer>
  </main>;
}
