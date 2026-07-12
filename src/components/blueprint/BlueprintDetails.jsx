import { Clock3, ExternalLink, Gauge, GitFork, Trophy } from "lucide-react";

const stack = ["React", "TypeScript", "Tailwind CSS", "Node.js", "Supabase"];

export default function BlueprintDetails() {
  return <div className="bp-details">
    <div className="bp-detail-card bp-description"><div className="bp-card-title"><span>Project overview</span><span className="bp-live">Generated</span></div><p>A focused productivity hub that turns study goals into a clear, motivating daily plan. Build task management, a focus timer, progress insights and a supportive AI check-in flow.</p><div className="bp-stack">{stack.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
    <div className="bp-metric-grid">
      <div className="bp-metric"><Clock3 size={17}/><span>Build time</span><strong>12–16 hrs</strong></div>
      <div className="bp-metric"><Gauge size={17}/><span>Difficulty</span><strong>Intermediate</strong></div>
      <div className="bp-metric impact"><Trophy size={17}/><span>Portfolio impact</span><strong>92 <small>/ 100</small></strong></div>
    </div>
    <div className="bp-detail-card bp-github"><div className="github-icon"><GitFork size={19}/></div><div><strong>aryan-ai/smart-study-planner</strong><span>Repository ready to create</span></div><button aria-label="Open repository"><ExternalLink size={15}/></button></div>
    <div className="bp-readme"><div className="bp-readme-head"><span><span className="orange-dot"/> README.md</span><span>Preview</span></div><div className="bp-code"><span className="muted"># </span>Smart Study Planner<br/><br/><span className="muted">## </span>Features<br/><span className="muted">- </span>AI-guided weekly study plans<br/><span className="muted">- </span>Deep focus sessions &amp; analytics<br/><span className="muted">- </span>Progress dashboard</div></div>
  </div>;
}
