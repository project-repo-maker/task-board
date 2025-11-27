import TaskCard from "./TaskCard";
import AddTaskModal from "./AddTaskModal";
import { Droppable } from "@hello-pangea/dnd";

function Column({ column, refresh }) {
  return (
    <div className="card p-3" style={{ width: "300px", minHeight: "200px" }}>
      <div className="d-flex justify-content-between">
        <h5>{column.name}</h5>

        <button className="btn btn-sm btn-success"
          data-bs-toggle="modal"
          data-bs-target={`#addTaskModal-${column._id}`}>
          + Task
        </button>
      </div>

      <Droppable droppableId={column._id}>
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps}
            className="mt-3">
            {column.tasks.map((task, index) => (
              <TaskCard key={task._id} task={task} index={index} refresh={refresh} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <AddTaskModal columnId={column._id} refresh={refresh} />
    </div>
  );
}

export default Column;
