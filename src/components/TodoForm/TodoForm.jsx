import "./TodoForm.css";
import Icon from "../Icon/Icon";
import TaskEditor from "../TaskEditor/TaskEditor";

const TodoForm = ({ open, setOpen, addTodo }) => {
  if (!open) {
    return (
      <button className="add-btn" onClick={() => setOpen(true)}>
        <span className="plus">
          <Icon name="plus" size={14} sw={2.5} />
        </span>
        Adicionar tarefa
        <kbd>N</kbd>
      </button>
    );
  }
  return (
    <TaskEditor
      quick
      resetOnSave
      initial={{}}
      submitLabel="Adicionar"
      onSave={addTodo}
      onCancel={() => setOpen(false)}
    />
  );
};

export default TodoForm;
