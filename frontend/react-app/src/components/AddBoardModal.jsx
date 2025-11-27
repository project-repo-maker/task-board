import { useState } from "react";
import api from "../services/api";

export default function AddBoardModal({ refresh }) {
  const [name, setName] = useState("");

  const handleCreate = async () => {
    try {
      await api.post("/boards", { name });
      setName("");
      if (refresh) refresh();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Failed to create board");
    }
  };

  return (
    <div className="modal fade" id="addBoardModal" tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content p-3">
          <h5 className="modal-title">Create Board</h5>

          <div className="modal-body">
            <input
              className="form-control"
              placeholder="Board name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
              Cancel
            </button>

            {/* data-bs-dismiss closes modal automatically */}
            <button
              type="button"
              className="btn btn-primary"
              data-bs-dismiss="modal"
              onClick={handleCreate}
            >
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
