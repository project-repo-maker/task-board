import { useState } from "react";
import api from "../services/api";

export default function AddColumnModal({ boardId, refresh }) {
  const [name, setName] = useState("");

  const handleCreate = async () => {
    try {
      await api.post("/columns", { name, boardId });
      setName("");
      if (refresh) refresh();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Failed to create column");
    }
  };

  return (
    <div className="modal fade" id="addColumnModal" tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content p-3">
          <h5 className="modal-title">Add Column</h5>

          <div className="modal-body">
            <input
              className="form-control"
              placeholder="Column name (e.g. To Do)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
              Cancel
            </button>

            <button
              type="button"
              className="btn btn-primary"
              data-bs-dismiss="modal"
              onClick={handleCreate}
            >
              Add Column
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
