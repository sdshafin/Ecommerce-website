import { CheckCircleIcon, CloseIcon } from './Icons.jsx';

// Temporary toast notification displayed at the bottom-right corner.
// Uses conditional rendering: returns null when there is no active message.
function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast__icon">
        <CheckCircleIcon size={18} />
      </span>
      <span className="toast__text">{message}</span>
      <button
        type="button"
        className="toast__close"
        onClick={onClose}
        aria-label="Dismiss notification"
      >
        <CloseIcon size={15} />
      </button>
    </div>
  );
}

export default Toast;
