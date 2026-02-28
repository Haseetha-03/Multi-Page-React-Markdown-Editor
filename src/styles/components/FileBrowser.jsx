import { useNavigate } from "react-router-dom";
import { useStore } from "../store/store";

export default function FileBrowser() {
  const navigate = useNavigate();

  const files = useStore((state) => state.files);
  const createFile = useStore((state) => state.createFile);

  const handleCreate = () => {
    createFile();

    // navigate to newest file
    const fileIds = Object.keys(useStore.getState().files);
    const latest = fileIds[fileIds.length - 1];

    navigate(`/editor/${latest}`);
  };

  return (
    <div
      data-testid="file-browser"
      style={{
        width: "250px",
        borderRight: "1px solid #ccc",
        padding: "10px"
      }}
    >
      <h3>Files</h3>

      <button
        data-testid="create-file-button"
        onClick={handleCreate}
      >
        + New File
      </button>

      <ul>
        {Object.values(files).map((file) => (
          <li
            key={file.id}
            data-testid={`file-item-${file.id}`}
            style={{ cursor: "pointer", marginTop: "8px" }}
            onClick={() => navigate(`/editor/${file.id}`)}
          >
            {file.name}
          </li>
        ))}
      </ul>
    </div>
  );
}