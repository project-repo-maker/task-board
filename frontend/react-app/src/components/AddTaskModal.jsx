import { useState } from "react";
import api from "../services/api";

export default function AddTaskModal({ columnId, boardId, refresh }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");

  const handleCreate = async () => {
    try {
      await api.post("/tasks", {
        title,
        description,
        priority,
        dueDate,
        boardId,
        columnId
      });
      setTitle("");
      setDescription("");
      setPriority("medium");
      setDueDate("");
      if (refresh) refresh();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Failed to create task");
    }
  };

  return (
    <div className="modal fade" id={`addTaskModal-${columnId}`} tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content p-3">
          <h5 className="modal-title">Create Task</h5>

          <div className="modal-body">
            <input
              className="form-control mb-2"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              className="form-control mb-2"
              placeholder="Description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <div className="mb-2">
              <label className="form-label small">Priority</label>
              <select className="form-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div>
              <label className="form-label small">Due date</label>
              <input
                type="date"
                className="form-control"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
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
              Create Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
