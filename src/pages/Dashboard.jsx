import { useState } from "react";
import { motion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Bell, BookOpen, BriefcaseBusiness, Check, ChevronRight, Compass, LayoutDashboard, Lightbulb, Rocket, Settings, Sparkles, Target, TrendingUp, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { skills } from "../data/skills";
import ThemeToggle from "../components/ThemeToggle";
import LiveAgentWidget from "../components/LiveAgentWidget";
import "../App.css";

const navigation = [[LayoutDashboard, "Overview"], [Compass, "Career strategy"], [BriefcaseBusiness, "Role intelligence"], [BookOpen, "Learning plan"], [Target, "Goals"]];
const roles = [{ logo:"N", color:"#e8f1ff", name:"Backend Developer", firm:"Nimble Labs", match:"94% match" }, { logo:"A", color:"#fff1e4", name:"Data Engineer", firm:"Astra Systems", match:"89% match" }, { logo:"H", color:"#edf8f0", name:"Cloud Engineer", firm:"Horizon Health", match:"86% match" }];

export default function Dashboard() {
  const [active, setActive] = useState("Overview");
  const [notice, setNotice] = useState(false);
  return <div className="app-shell"><div className="app-layout"><aside className="sidebar">
    <div className="brand"><div className="brand-mark"><Sparkles size={17}/></div><span>Team Vibe</span></div>
    <div className="brand-subtitle">Agentic AI Career Co-Pilot</div>
    <nav className="nav">{navigation.map(([Icon,label]) => <button key={label} className={active===label?"active":""} onClick={() => setActive(label)}><Icon size={17}/><span>{label}</span></button>)}<Link to="/blueprint" className="nav-link"><Rocket size={17}/><span>Project blueprint</span></Link><Link to="/interview" className="nav-link"><UserRound size={17}/><span>Mock interview</span></Link><Link to="/agents" className="nav-link"><Sparkles size={17}/><span>AI agents</span></Link><button><Settings size={17}/><span>Settings</span></button></nav>
    <div className="user-card"><div className="user-avatar">AR</div><div><strong>Aryan</strong><span>BCA Student</span><span>Garden City University</span></div></div>
    <div className="pro-card"><h4>Autonomous career mode</h4><p>Let your AI team coordinate opportunities, interviews, and portfolio proof.</p><button onClick={() => setNotice(true)}>Open agent controls</button></div>
  </aside><main className="main">
    <header className="topbar"><div className="crumb">Team Vibe <ChevronRight size={12} style={{verticalAlign:"middle"}}/> Agentic AI Career Co-Pilot</div><div className="top-actions"><ThemeToggle/><button className="icon-button" onClick={() => setNotice(true)} aria-label="Notifications"><Bell size={17}/></button><div className="profile"><div className="avatar">AR</div><span>Aryan</span></div></div></header>
    <section className="welcome"><div><h1>Good morning, Aryan <span aria-hidden>👋</span></h1><p>Your autonomous career team has already identified your highest-leverage next moves.</p></div></section>
    {notice && <div className="notice">Agent controls are live. Your career team is prioritising the next best action.</div>}
    <section className="system-banner">

  <div className="system-state">
    <div className="live-dot"></div>

    <div>
      <strong>Autonomous System Active</strong>

      <p>4 AI Agents Running</p>
    </div>
  </div>

  <div className="system-sync">

      <span>Last Sync</span>

      <strong>2 seconds ago</strong>

  </div>

  <div className="system-scan">

      <span className="scan-pill">GitHub</span>

      <span className="scan-pill">LinkedIn</span>

      <span className="scan-pill">Projects</span>

      <span className="scan-pill">Interview Readiness</span>

  </div>

</section>
    <section className="overview"><motion.div className="hero-card" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><h2>Your next best move</h2><p>Your AI agents identified a high-impact opportunity.

Generate a production-ready AI portfolio project based on your GitHub profile to unlock additional interview opportunities.</p><div className="hero-actions"><button className="primary" onClick={() => setActive("Learning plan")}>Generate AI Blueprint <ChevronRight size={14}/></button><button className="secondary" onClick={() => setNotice(true)}><Rocket size={14}/> View strategy</button></div></motion.div><div className="score-card"><div><div className="eyebrow">Career readiness score</div><div className="score-row"><div className="score">91<small>/100</small></div><div className="ring"/></div></div><div className="score-note"><TrendingUp size={13}/> Up 8 points this month</div></div></section>
    <section className="content-grid"><div><div className="card"><div className="card-head"><div><h3>Skills market fit</h3><span className="subtle">How your capabilities compare with current demand</span></div><button className="text-link">Explore skills</button></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={skills} margin={{top:8,right:4,left:-22,bottom:0}}><defs><linearGradient id="skillFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#7061df" stopOpacity=".28"/><stop offset="100%" stopColor="#7061df" stopOpacity="0"/></linearGradient></defs><CartesianGrid stroke="var(--chart-grid, #eef0f5)" vertical={false}/><XAxis dataKey="name" tick={{fontSize:10,fill:"var(--chart-text, #8c95a7)"}} axisLine={false} tickLine={false}/><YAxis domain={[0,100]} hide/><Tooltip contentStyle={{fontSize:11,borderRadius:9,border:"1px solid var(--line, #e8eaf0)"}}/><Area type="monotone" dataKey="demand" stroke="#6b5bdd" strokeWidth={2.5} fill="url(#skillFill)"/><Area type="monotone" dataKey="user" stroke="#46b887" strokeWidth={3} fill="transparent"/></AreaChart></ResponsiveContainer></div><div className="skill-key"><span><i className="key-dot" style={{background:"#6b5bdd"}}/>Market demand</span><span><i className="key-dot" style={{background:"#46b887"}}/>Your proficiency</span></div></div><div className="card career-card"><div className="card-head"><div><h3>Your career roadmap</h3><span className="subtle">Focused milestones for your AI product path</span></div><button className="text-link">View roadmap</button></div><div className="timeline">{[["Foundation skills","Completed","complete"],["Build a practical portfolio","In progress","next"],["Land your target role","Next milestone","next"]].map(([title,label,state],i) => <div className="timeline-item" key={title}><div className="step">{i===0?<Check size={13}/>:i+1}</div><div><strong>{title}</strong><span>{i===0?"Python, SQL and analytics":i===1?"2 of 4 projects complete":"Estimated in 8–10 weeks"}</span></div><div className={`status ${state === "next" ? "next" : ""}`}>{label}</div></div>)}</div></div></div><div className="right-col"><LiveAgentWidget/><div className="card"><div className="card-head"><div><h3>Top role matches</h3><span className="subtle">Fresh opportunities selected by Talent Scout</span></div><button className="text-link" onClick={() => setActive("Role intelligence")}>See all</button></div>{roles.map((role) => <div className="role" key={role.name}><div className="company" style={{background:role.color}}>{role.logo}</div><div><strong>{role.name}</strong><span>{role.firm} · Remote</span></div><div className="match">{role.match}</div></div>)}</div><div className="card insight"><div className="card-head"><div><h3>AI career insight</h3><span className="subtle">Based on your activity</span></div><Lightbulb size={17} color="#d9a41b"/></div><div className="insight-content"><div className="insight-icon"><Sparkles size={18}/></div><div>Professionals who add cloud delivery evidence to their portfolio see an average <strong>18% increase</strong> in relevant job matches.</div></div></div></div></section>
    <footer className="team-footer">© 2026 Team Vibe<span>·</span> Agentic AI Career Co-Pilot</footer>
  </main></div></div>;
}
