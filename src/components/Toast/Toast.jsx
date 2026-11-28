import "./Toast.css";

const Toast = ({ message, undo, onClose }) => (
  <div className="toast glass" role="status">
    <span>{message}</span>
    {undo && (
      <button
        className="toast-undo"
        onClick={() => {
          undo();
          onClose();
        }}
      >
        Desfazer
      </button>
    )}
    <i className="toast-time" />
  </div>
);

export default Toast;
