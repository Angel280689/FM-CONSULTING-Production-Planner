import Paper from "@mui/material/Paper";
import type { ReactNode } from "react";

type FMCardProps = {
  children: ReactNode;
};

export default function FMCard({ children }: FMCardProps) {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        borderRadius: 3,
      }}
    >
      {children}
    </Paper>
  );
}