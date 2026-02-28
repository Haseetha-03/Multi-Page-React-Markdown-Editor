import { useStore } from "../store/store";

export default function StatusBar() {
  const { files, activeFileId } = useStore();

  const content = files[activeFileId]?.content || "";

  // word count logic
  const wordCount = content.trim()
    ? content.trim().split(/\s+/).length
    : 0;

  return (
    <div
      data-testid="word-count-display"
      style={{
        padding: "8px",
        borderTop: "1px solid #ccc",
        fontSize: "14px"
      }}
    >
      Words: {wordCount}
    </div>
  );
}