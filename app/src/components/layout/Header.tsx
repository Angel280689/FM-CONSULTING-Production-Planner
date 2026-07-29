export default function Header() {
  return (
    <header
      style={{
        height: "80px",
        background: "#ffffff",
        borderBottom: "1px solid #dcdcdc",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 35px",
      }}
    >
      <div>
        <h2
          style={{
            margin: 0,
            color: "#16324F",
            fontSize: "28px",
            fontWeight: 700,
            letterSpacing: "0.5px",
          }}
        >
          FM CONSULTING
        </h2>

        <div
          style={{
            fontSize: "15px",
            color: "#5f6b7a",
            marginTop: "4px",
          }}
        >
          Production Planner
        </div>

        <div
          style={{
            fontSize: "12px",
            color: "#8b97a8",
          }}
        >
          Planificación inteligente para talleres de carrocería
        </div>
      </div>

      <div
        style={{
          textAlign: "right",
        }}
      >
        <div
          style={{
            fontSize: "14px",
            color: "#8b97a8",
          }}
        >
          Tecnología
        </div>

        <div
          style={{
            fontSize: "20px",
            fontWeight: 700,
            color: "#16324F",
          }}
        >
          FM Engine
        </div>
      </div>
    </header>
  );
}