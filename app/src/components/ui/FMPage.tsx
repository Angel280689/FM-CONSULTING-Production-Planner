import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import type { ReactNode } from "react";

type FMPageProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export default function FMPage({
  title,
  subtitle,
  children,
}: FMPageProps) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography
  variant="h4"
  color="primary"
  sx={{
    fontWeight: "bold",
  }}
>
  {title}
</Typography>

      {subtitle && (
        <Typography
  sx={{
    color: "text.secondary",
    mb: 3,
  }}
>
          {subtitle}
        </Typography>
      )}

      <Paper
        elevation={2}
        sx={{
          p: 3,
          mt: 2,
        }}
      >
        {children}
      </Paper>
    </Box>
  );
}