import TaskItem from "./TaskItem.tsx";

import { type Task } from "../App.types.ts";

type TaskListProps = {
  filteredTasks: Task[];
  toggleComplete: (id: number) => void;
};

const TaskList: React.FC<TaskListProps> = ({
  filteredTasks,
  toggleComplete,
}) => {
  return (
    <ul style={{ marginTop: 20 }}>
      {filteredTasks.map((task) => (
        <TaskItem task={task} toggleComplete={toggleComplete} key={task.id} />
      ))}
    </ul>
  );
};

export default TaskList;
