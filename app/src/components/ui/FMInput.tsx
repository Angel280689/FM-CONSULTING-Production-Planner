import TextField from "@mui/material/TextField";

type FMInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
};

export default function FMInput({
  label,
  value,
  onChange,
  type = "text",
}: FMInputProps) {
  return (
    <TextField
      fullWidth
      label={label}
      value={value}
      type={type}
      variant="outlined"
      margin="normal"
      onChange={(e) => onChange(e.target.value)}
    />
  );
}