import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Column from "../components/Column";
import AddColumnModal from "../components/AddColumnModal";
import AddTaskModal from "../components/AddTaskModal";
import { DragDropContext } from "@hello-pangea/dnd";

function BoardDetail() {
  const { id } = useParams();
  const [columns, setColumns] = useState([]);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");

  useEffect(() => {
    loadColumns();
  }, []);

  const loadColumns = async () => {
    const res = await api.get(`/boards/${id}`);
    setColumns(res.data.columns);
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    await api.put("/tasks/move", result);
    loadColumns();
  };

  const filteredColumns = columns.map(col => ({
    ...col,
    tasks: col.tasks.filter(task =>
      (task.title.toLowerCase().includes(search.toLowerCase()) ||
       task.description.toLowerCase().includes(search.toLowerCase())) &&
      (priorityFilter === "" || task.priority === priorityFilter)
    )
  }));

  return (
    <div className="container-fluid mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h3>Board Detail</h3>

        <button className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#addColumnModal">
          + Add Column
        </button>
        <AddTaskModal boardID={id} refresh={loadColumns} />
      </div>

      <div className="d-flex gap-3 mt-4">
        <input
          className="form-control w-25"
          placeholder="Search tasks…"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select className="form-select w-25"
          onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="d-flex gap-4 mt-4 overflow-auto">
          {filteredColumns.map(col => (
            <Column key={col._id} column={col} refresh={loadColumns} />
          ))}
        </div>
      </DragDropContext>

      <AddColumnModal boardId={id} refresh={loadColumns} />
    </div>
  );
}

export default BoardDetail;
