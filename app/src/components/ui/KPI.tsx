type KPIProps = {
  title: string;
  value: string | number;
  color?: string;
};

export default function KPI({
  title,
  value,
  color = "#16324F",
}: KPIProps) {
  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        minWidth: "220px",
        flex: 1,
      }}
    >
      <div
        style={{
          fontSize: "14px",
          color: "#777",
        }}
      >
        {title}
      </div>

      <div
        style={{
          marginTop: "12px",
          fontSize: "34px",
          fontWeight: "bold",
          color,
        }}
      >
        {value}
      </div>
    </div>
  );
}