import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useStore } from "../store/store";
import StatusBar from "../components/StatusBar";``
import FileBrowser from "../components/FileBrowser";
import Editor from "../components/Editor";
import Preview from "../components/Preview";
import ThemeToggle from "../components/ThemeToggle";
export default function EditorPage() {
  const { fileId } = useParams();
  const setActiveFileId = useStore((s) => s.setActiveFileId);
  const files = useStore((s) => s.files);
const activeFileId = useStore((s) => s.activeFileId);

const content = files[activeFileId]?.content || "";

  useEffect(() => {
    if (fileId) setActiveFileId(fileId);
  }, [fileId]);
const theme = useStore((s) => s.theme);

useEffect(() => {
  document.documentElement.classList.toggle(
    "dark",
    theme === "dark"
  );
}, [theme]);

 return (
  <div
    data-testid="editor-layout"
    style={{
      display: "flex",
      minHeight: "100vh",
      width:"100%"
    }}
  >
    {/* Sidebar */}
    <FileBrowser />

    {/* RIGHT SIDE */}
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column"   // ⭐ IMPORTANT
      }}
    >
      {/* Editor + Preview */}
      <div style={{ flex: 1, display: "flex" }}>
        <div style={{ width: "50%" }}>
          <Editor />
        </div>

        <div style={{ width: "50%" }}>
          <Preview content={content} />
        </div>
      </div>

      {/* ✅ ADD STATUS BAR HERE */}
      <ThemeToggle />
<StatusBar />
    </div>
  </div>
);
}