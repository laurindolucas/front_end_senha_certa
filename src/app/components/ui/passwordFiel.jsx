import { useState } from "react";

export default function PasswordField({ value }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex items-center justify-between bg-gray-700 px-3 py-2 rounded-lg">
      <span className="font-mono text-sm">
        {visible ? value : "••••••••••"}
      </span>

      <button
        onClick={() => setVisible(!visible)}
        className="text-xs text-blue-600"
      >
        {visible ? "Ocultar" : "Mostrar"}
      </button>
    </div>
  );
}