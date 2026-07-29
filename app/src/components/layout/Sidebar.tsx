import { NavLink } from "react-router-dom";

const menu = [
  { title: "🏠 Inicio", path: "/" },

  { title: "📅 Agenda", path: "/agenda" },

  { title: "🏭 Carga de Trabajo", path: "/workload" },

  { title: "🚗 Vehículos", path: "/vehicles" },

  { title: "👨‍🔧 Operarios", path: "/operators" },

  { title: "📊 Dashboard", path: "/dashboard" },

  { title: "⚙️ Configuración", path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside
      style={{
        width: 270,
        background: "#17324d",
        color: "white",
        padding: 20,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2
        style={{
          margin: 0,
          color: "#FFD700",
          fontSize: 28,
        }}
      >
        FM CONSULTING
      </h2>

      <div
        style={{
          marginBottom: 25,
          opacity: .8,
        }}
      >
        Production Planner
      </div>

      <hr />

      {menu.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          style={({ isActive }) => ({
            color: "white",
            textDecoration: "none",
            padding: 12,
            borderRadius: 8,
            marginTop: 6,
            background: isActive ? "#1F4E79" : "transparent",
            fontWeight: isActive ? 700 : 400,
          })}
        >
          {item.title}
        </NavLink>
      ))}

      <div
        style={{
          marginTop: "auto",
          opacity: .7,
          fontSize: 12,
        }}
      >
        FM Engine
        <br />
        Version 2.0
      </div>
    </aside>
  );
}