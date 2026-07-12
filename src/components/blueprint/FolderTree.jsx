import { ChevronDown, ChevronRight, FileCode2, FileJson, Folder, FolderOpen } from "lucide-react";

const tree = [
  { label: "smart-study-planner", type: "root", open: true },
  { label: "src", type: "folder", open: true, level: 1 },
  { label: "components", type: "folder", open: true, level: 2 },
  { label: "TaskCard.tsx", type: "tsx", level: 3 },
  { label: "FocusTimer.tsx", type: "tsx", level: 3 },
  { label: "pages", type: "folder", open: false, level: 2 },
  { label: "App.tsx", type: "tsx", level: 2 },
  { label: "package.json", type: "json", level: 1 },
  { label: "README.md", type: "md", level: 1 },
];

export default function FolderTree() {
  return <div className="bp-tree">{tree.map((item) => <div className={'bp-tree-row '+(item.type === 'root' ? 'root' : '')} key={item.label} style={{ paddingLeft: 14 + item.level * 18 }}>
    {item.type === "folder" || item.type === "root" ? (item.open ? <ChevronDown size={13} /> : <ChevronRight size={13} />) : <span className="tree-indent" />}
    {item.type === "folder" || item.type === "root" ? (item.open ? <FolderOpen size={15} /> : <Folder size={15} />) : item.type === "json" ? <FileJson size={14} /> : <FileCode2 size={14} />}
    <span>{item.label}</span>
  </div>)}</div>;
}
