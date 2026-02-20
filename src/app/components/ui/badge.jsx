export default function Badge({ children, color = "green" }) {
  const colors = {
    green: "bg-green-100 text-green-700",
    red: "bg-red-100 text-red-700",
    yellow: "bg-yellow-100 text-yellow-700",
    blue: "bg-blue-100 text-blue-700"
  };

  return (
    <span className={`text-xs px-2 py-1 rounded-full ${colors[color]}`}>
      {children}
    </span>
  );
}