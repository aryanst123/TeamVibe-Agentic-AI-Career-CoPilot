import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Bell, Braces, Check, CircleDashed, Code2, FileText, GitFork, Sparkles, WandSparkles } from "lucide-react";
import { Link } from "react-router-dom";
import FolderTree from "../components/blueprint/FolderTree";
import BlueprintDetails from "../components/blueprint/BlueprintDetails";
import ThemeToggle from "../components/ThemeToggle";
import "../blueprint.css";

const steps = ["Reviewing your skills", "Selecting the right scope", "Structuring your blueprint"];

export default function BlueprintGenerator() {
  const [brief, setBrief] = useState("I want to build a smart study planner that helps students organize their learning goals, stay focused, and track progress.");
  const [generating, setGenerating] = useState(false);
  const [ready, setReady] = useState(true);
  const generate = () => { setReady(false); setGenerating(true); window.setTimeout(() => { setGenerating(false); setReady(true); }, 2100); };
  return <div className="bp-page min-h-screen"><header className="bp-topbar"><Link to="/" className="bp-back"><ArrowLeft size={16}/> Back to dashboard</Link><div className="bp-brand"><div><Sparkles size={16}/></div>VisionX</div><div className="bp-user"><ThemeToggle/><button aria-label="Notifications"><Bell size={16}/></button><span>AR</span></div></header>
    <main className="bp-main"><motion.section className="bp-intro" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><div className="bp-kicker"><WandSparkles size={14}/> AI project builder</div><h1>Turn your skills into a<br/><em>portfolio-ready project.</em></h1><p>Describe what you want to create. We’ll shape a tailored blueprint that makes your next project easy to start and impressive to share.</p></motion.section>
    <section className="bp-workspace"><div className="bp-input-panel"><div className="bp-input-head"><div><h2>What would you like to build?</h2><p>Tell us the idea, audience, or skills you’d like to practice.</p></div><Code2 size={19}/></div><textarea value={brief} onChange={(e) => setBrief(e.target.value)} maxLength={450}/><div className="bp-input-footer"><span>{brief.length} / 450</span><button onClick={generate} disabled={generating || !brief.trim()}>{generating ? <CircleDashed className="spin" size={17}/> : <Sparkles size={17}/>} {generating ? "Generating your blueprint..." : "Generate Blueprint"}</button></div></div>
      <div className="bp-skill-row"><span>Make it personal</span>{["React", "Problem solving", "UI design", "APIs"].map((skill) => <button key={skill}>{skill} <Check size={12}/></button>)}</div>
    </section>
    <AnimatePresence mode="wait">{generating ? <motion.section className="bp-generating" key="generating" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><div className="bp-orbit"><Braces size={29}/></div><div><h2>Crafting a project you’ll be proud of</h2><p>Matching your skills with a practical, high-impact build.</p><div className="bp-progress">{steps.map((step, i) => <motion.div key={step} initial={{opacity:.3}} animate={{opacity:1}} transition={{delay:i*.55}}><Check size={13}/>{step}</motion.div>)}</div></div></motion.section> : ready && <motion.section className="bp-result" key="result" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}}><div className="bp-result-head"><div><span className="bp-kicker"><Sparkles size={13}/> Your custom blueprint</span><h2>Smart Study Planner</h2><p>A full-stack productivity app with a thoughtful focus on student experience.</p></div><div className="bp-result-actions"><button><FileText size={15}/> Export README</button><button><GitFork size={15}/> Create repo</button></div></div><div className="bp-result-grid"><div className="bp-tree-card"><div className="bp-codebar"><span><i/><i/><i/></span><span>EXPLORER</span></div><FolderTree/></div><BlueprintDetails/></div></motion.section>}</AnimatePresence></main>
  </div>;
}
