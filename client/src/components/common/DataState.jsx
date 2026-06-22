import "../../styles/all.css";
import { AlertCircle, Inbox, LoaderCircle } from "lucide-react";

function DataState({ action, message, type = "empty" }) {
  const Icon =
    type === "loading" ? LoaderCircle : type === "error" ? AlertCircle : Inbox;

  return (
    <div className={`data-state data-state--${type}`} role="status">
      <Icon
        className={type === "loading" ? "spin" : ""}
        size={26}
        aria-hidden="true"
      />
      <p>{message}</p>
      {action}
    </div>
  );
}

export default DataState;
