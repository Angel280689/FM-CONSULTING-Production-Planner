import Button from "@mui/material/Button";
import type { ReactNode } from "react";

type FMButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: "contained" | "outlined" | "text";
};

export default function FMButton({
  children,
  onClick,
  variant = "contained",
}: FMButtonProps) {
  return (
    <Button
      variant={variant}
      onClick={onClick}
      color="primary"
      size="large"
      fullWidth
      sx={{
        height: 48,
        fontWeight: 600,
        borderRadius: 2,
      }}
    >
      {children}
    </Button>
  );
}