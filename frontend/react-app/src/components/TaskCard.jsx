import { Draggable } from "@hello-pangea/dnd";

function TaskCard({ task, index }) {
  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided) => (
        <div className={`card p-2 mb-3 border-${task.priority}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <h6>{task.title}</h6>
          <p className="small">{task.description}</p>

          <span className={`badge bg-${task.priority === "high"
            ? "danger" : task.priority === "medium" ? "warning" : "success"}`}>
            {task.priority}
          </span>

          <p className="text-muted mt-1 small">
            Due: {task.dueDate?.slice(0, 10)}
          </p>
        </div>
      )}
    </Draggable>
  );
}

export default TaskCard;
