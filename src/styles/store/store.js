import { create } from "zustand";
import { persist } from "zustand/middleware";

const LOCAL_STORAGE_KEY = "markdown-editor-storage";

export const useStore = create(
  persist(
    (set, get) => ({
      // =============================
      // STATE
      // =============================
      files: {
        "welcome.md": {
          id: "welcome.md",
          name: "welcome.md",
          content: "# Welcome!"
        }
      },

      activeFileId: "welcome.md",

      theme: "light",

      // =============================
      // ACTIONS
      // =============================

      // Create new markdown file
      createFile: () => {
        const files = get().files;

        let index = 1;
        let newId = "untitled.md";

        // Ensure unique filename
        while (files[newId]) {
          index++;
          newId = `untitled-${index}.md`;
        }

        const newFile = {
          id: newId,
          name: newId,
          content: ""
        };

        set({
          files: {
            ...files,
            [newId]: newFile
          },
          activeFileId: newId
        });
      },

      // Update markdown content
      updateFileContent: (fileId, newContent) => {
        const files = get().files;

        set({
          files: {
            ...files,
            [fileId]: {
              ...files[fileId],
              content: newContent
            }
          }
        });
      },

      // Change active file
      setActiveFileId: (fileId) => {
        set({ activeFileId: fileId });
      },

      // Toggle light/dark theme
      toggleTheme: () => {
        set((state) => ({
          theme: state.theme === "light" ? "dark" : "light"
        }));
      }
    }),
    {
      name: LOCAL_STORAGE_KEY
    }
  )
);


// =======================================
// AUTO-APPLY THEME TO <html> (Req #11)
// =======================================
useStore.subscribe((state) => {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle(
      "dark",
      state.theme === "dark"
    );
  }
});


// =======================================
// REQUIRED FOR EVALUATION (Req #12)
// =======================================
if (typeof window !== "undefined") {
  // Expose Zustand store
  window.zustandStore = useStore;

  // Expose function to inspect LocalStorage
  window.getLocalStorageState = () => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!data) return null;

    const parsed = JSON.parse(data);

    // Zustand persist wraps state inside { state, version }
    return parsed.state;
  };
}