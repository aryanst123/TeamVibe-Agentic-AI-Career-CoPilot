import { motion } from "framer-motion";

const bars = [21, 34, 48, 30, 59, 41, 72, 53, 38, 64, 45, 29, 52, 68, 43, 31, 57, 37, 24];

export default function VoiceWaveform({ active }) {
  return <div className="voice-wave" aria-label="Voice waveform">{bars.map((height, index) => <motion.i key={index} animate={active ? { height: [height * .44, height, height * .58] } : { height: height * .25 }} transition={{ repeat: Infinity, duration: .7 + (index % 4) * .16, delay: index * .035 }} />)}</div>;
}
