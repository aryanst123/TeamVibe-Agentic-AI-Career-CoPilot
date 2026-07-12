import { motion } from "framer-motion";
import { Activity, ArrowUpRight, Check, Clock3, MoreHorizontal } from "lucide-react";

function MiniChart({ points, color }) {
  const path = points.map((point, i) => `${i ? "L" : "M"}${i * 20},${48 - point}`).join(" ");
  const area = `${path} L120,54 L0,54 Z`;
  return <svg className="agent-chart" viewBox="0 0 120 55" preserveAspectRatio="none"><defs><linearGradient id={`fill-${color}`} x1="0" x2="0" y1="0" y2="1"><stop stopColor={color} stopOpacity=".24"/><stop offset="1" stopColor={color} stopOpacity="0"/></linearGradient></defs><path d={area} fill={`url(#fill-${color})`}/><path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function AgentCard({ agent, index }) {
  const Icon = agent.icon;
  return <motion.article className="agent-card" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:index*.1,duration:.45}} whileHover={{y:-4}}><div className="agent-glow" style={{background:agent.tint}}/><header className="agent-card-head"><div className="agent-ident"><div className="agent-avatar" style={{color:agent.color, background:agent.tint}}><Icon size={20}/></div><div><h2>{agent.name}</h2><span className="agent-status"><i/> Online · {agent.status || "Working"}</span></div></div><button aria-label={`Options for ${agent.name}`}><MoreHorizontal size={18}/></button></header><div className="agent-task"><span>Current task</span><strong>{agent.task}</strong><p><Clock3 size={12}/> {agent.action}</p></div><div className="agent-progress"><div><span>Task progress</span><b>{agent.progress}%</b></div><div className="progress-track"><motion.i initial={{width:0}} animate={{width:`${agent.progress}%`}} transition={{delay:index*.1+.25,duration:.7}} style={{background:agent.color}}/></div></div><div className="agent-performance"><div><span>Performance</span><strong>{agent.metric}</strong><small><ArrowUpRight size={11}/> {agent.change}</small></div><MiniChart points={agent.chart} color={agent.color}/></div><footer className="agent-card-foot"><div><span><Activity size={13}/> Last activity</span><p><Check size={12}/>{agent.lastAction}</p></div><button className="agent-details">View details <ArrowUpRight size={12}/></button></footer></motion.article>;
}
