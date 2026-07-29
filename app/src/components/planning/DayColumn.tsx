type Props = {
  title: string;
  children?: React.ReactNode;
};

export default function DayColumn({ title, children }: Props) {
  return (
    <div
      style={{
        flex: 1,
        minHeight: 220,
        background: "#f8f8f8",
        borderRadius: 10,
        padding: 10,
        border: "1px solid #ddd",
      }}
    >
      <div
        style={{
          textAlign: "center",
          fontWeight: 700,
          marginBottom: 10,
          color: "#16324F",
        }}
      >
        {title}
      </div>

      {children}
    </div>
  );
}