
function StatusBadge({ status }) {
  // Assign colors based on status
  const statusColors = {
    Todo: "bg-gray-300 text-gray-800",
    Pending: "bg-yellow-200 text-yellow-800",
    Completed: "bg-green-200 text-green-800",
    InProgress: "bg-blue-200 text-blue-800",
    OnHold: "bg-orange-200 text-orange-800",
    Cancelled: "bg-red-200 text-red-800",
  };

  const colorClass = statusColors[status] || "bg-gray-300 text-gray-800";

  return (
    <span
      className={`px-2 py-1 text-xs font-semibold rounded-full ${colorClass}`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
