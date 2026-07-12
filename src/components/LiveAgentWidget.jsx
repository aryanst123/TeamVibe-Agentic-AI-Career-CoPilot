import { motion } from "framer-motion";
import { Bot, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const activity = [["Talent Scout", "Scanning internships...", "#5a75e4"], ["Technical Interviewer", "Preparing mock interview...", "#9a67d6"], ["Strategist", "Updating roadmap...", "#dd8842"], ["Portfolio Builder", "Generating project blueprint...", "#41a17c"]];

export default function LiveAgentWidget() { return <div className="card live-agent-widget"><div className="card-head"><div><h3><Bot size={15}/> Autonomous agents</h3><span className="subtle">Your career team is working</span></div><Link className="text-link" to="/agents">View all <ChevronRight size={13}/></Link></div><div className="agent-live-list">{activity.map(([name, task, color], index) => <motion.div className="agent-live-row" key={name} initial={{opacity:0,x:8}} animate={{opacity:1,x:0}} transition={{delay:index*.08}}><i style={{background:color}}><span/></i><div><strong>{name}</strong><span>{task}</span></div></motion.div>)}</div></div>; }
