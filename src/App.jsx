import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./styles/pages/Home";
import EditorPage from "./styles/pages/EditorPage";

function App() {
  return (
    <Routes>
      {/* redirect root to editor */}
      <Route
        path="/"
        element={<Navigate to="/editor/welcome.md" replace />}
      />

      {/* keep routes */}
      <Route path="/home" element={<Home />} />
      <Route path="/editor/:fileId" element={<EditorPage />} />
    </Routes>
  );
}

export default App;