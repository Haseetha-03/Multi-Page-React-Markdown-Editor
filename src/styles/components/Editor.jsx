import { useEffect, useRef, useState } from "react";
import { useStore } from "../store/store";

export default function Editor() {
  const activeFileId = useStore((s) => s.activeFileId);
  const files = useStore((s) => s.files);
  const updateFileContent = useStore((s) => s.updateFileContent);

  const [value, setValue] = useState(
    files[activeFileId]?.content || ""
  );

  const debounceRef = useRef(null);

  // update local textarea when file changes
  useEffect(() => {
    setValue(files[activeFileId]?.content || "");
  }, [activeFileId, files]);

  // ✅ DEBOUNCED SAVE (500ms)
  useEffect(() => {
    if (!activeFileId) return;

    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      updateFileContent(activeFileId, value);
    }, 500);

    return () => clearTimeout(debounceRef.current);
  }, [value]);

  return (
    <textarea
      data-testid="markdown-editor"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      style={{
        width: "100%",
        height: "100%",
        padding: "12px",
        fontSize: "16px",
        border: "none",
        resize: "none",
        outline: "none"
      }}
    />
  );
}