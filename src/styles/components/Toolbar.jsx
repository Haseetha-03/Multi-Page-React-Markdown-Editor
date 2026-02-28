import { useRef } from "react";

export default function Toolbar({ textareaRef }) {
  const wrapSelection = (wrapper) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const value = textarea.value;

    const selectedText = value.substring(start, end);

    let newText;

    if (selectedText) {
      newText =
        value.substring(0, start) +
        wrapper +
        selectedText +
        wrapper +
        value.substring(end);
    } else {
      const insert = wrapper + "text" + wrapper;
      newText =
        value.substring(0, start) +
        insert +
        value.substring(end);
    }

    textarea.value = newText;
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
  };

  return (
    <div style={{ padding: "8px", borderBottom: "1px solid #ccc" }}>
      <button
        data-testid="toolbar-bold-button"
        onClick={() => wrapSelection("**")}
      >
        Bold
      </button>

      <button
        data-testid="toolbar-italic-button"
        onClick={() => wrapSelection("*")}
        style={{ marginLeft: "10px" }}
      >
        Italic
      </button>
    </div>
  );
}