import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, BarChart3, Bell, ChevronDown, Clock3, Mic, Pause, Send, Sparkles, Square, UserRound, Volume2 } from "lucide-react";
import { Link } from "react-router-dom";
import VoiceWaveform from "../components/interview/VoiceWaveform";
import FeedbackPanel from "../components/interview/FeedbackPanel";
import ThemeToggle from "../components/ThemeToggle";
import "../interview.css";

const transcript = [
  ["00:06", "Sure. In my last role, our onboarding experience was causing a lot of support tickets..."],
  ["00:14", "I worked with product and engineering to map the biggest friction points, then we simplified the first-run flow."],
  ["00:25", "As a result, activation improved by 22% in the following quarter."],
];

function formatTime(seconds) { return `00:${String(seconds).padStart(2, "0")}`; }

export default function MockInterview() {
  const [recording, setRecording] = useState(true);
  const [seconds, setSeconds] = useState(28);
  const [sent, setSent] = useState(false);
  useEffect(() => { if (!recording) return undefined; const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000); return () => window.clearInterval(timer); }, [recording]);
  return <div className="interview-page"><header className="interview-topbar"><Link to="/" className="interview-back"><ArrowLeft size={16}/> Dashboard</Link><div className="interview-brand"><i><Sparkles size={16}/></i> VisionX</div><div className="interview-profile"><ThemeToggle/><button aria-label="Notifications"><Bell size={16}/></button><span>AR</span></div></header>
    <main className="interview-main"><motion.div className="interview-heading" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}><div><span className="live-pill"><i/> LIVE SESSION</span><h1>Mock interview practice</h1><p>Product Analyst · Behavioral round</p></div><button className="session-menu">Session details <ChevronDown size={15}/></button></motion.div>
      <div className="interview-layout"><section className="voice-stage"><div className="question-card"><div className="question-meta"><span><Volume2 size={14}/> Interviewer</span><small>Question 3 of 6</small></div><h2>“Tell me about a time you used data to influence an important product decision.”</h2><p>Take a moment to structure your response using the STAR method. Speak naturally — we’ll provide thoughtful feedback as you go.</p></div>
        <div className="recording-zone"><div className={'mic-orbit '+(recording ? 'active' : '')}><div className="mic-ripple r1"/><div className="mic-ripple r2"/><button onClick={() => setRecording((value) => !value)} aria-label={recording ? "Pause recording" : "Start recording"}>{recording ? <Mic size={29}/> : <Pause size={27}/>}</button></div><div className="recording-status"><span className={recording ? "record-dot" : ""}>{recording ? "Recording" : "Paused"}</span><b>{formatTime(seconds)}</b></div><VoiceWaveform active={recording}/><p className="voice-hint">{recording ? "Listening for your response..." : "Recording paused — continue when you’re ready"}</p></div>
        <div className="transcript-card"><div className="transcript-head"><div><h3>Live transcript</h3><span>Captured from your response</span></div><button onClick={() => setSent(true)}><Send size={14}/> {sent ? "Saved" : "Save response"}</button></div><div className="transcript-lines">{transcript.map(([time, content], index) => <motion.p key={time} initial={{opacity:0,x:-7}} animate={{opacity:1,x:0}} transition={{delay:index*.15}}><time>{time}</time><span>{content}</span></motion.p>)}</div></div>
      </section><FeedbackPanel /></div>
      <section className="analytics-strip"><div className="analytics-intro"><BarChart3 size={17}/><div><strong>Speech analytics</strong><span>Updated as you speak</span></div></div><div className="analytic"><span>Speaking pace</span><strong>142 <small>wpm</small></strong><i className="good">Great pace</i></div><div className="analytic"><span>Filler words</span><strong>3</strong><i>“um” · “like”</i></div><div className="analytic"><span>Response clarity</span><strong>High</strong><i className="good">Easy to follow</i></div><div className="analytics-action"><button onClick={() => setRecording(false)}><Square size={13}/> End practice</button></div></section>
    </main></div>;
}
