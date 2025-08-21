type TaskItemType = {
  id: number;
  completed: boolean;
  title: string;
  dueDate?: string;
};

type TaskItemProps = {
  task: TaskItemType;
  toggleComplete: (id: number) => void;
};

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  toggleComplete: toggleComplete,
}) => {
  return (
    <li key={task.id}>
      <label
        style={{
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
        />
        {task.title}
        {task.dueDate && ` (Due: ${task.dueDate})`}
      </label>
    </li>
  );
};

export default TaskItem;
