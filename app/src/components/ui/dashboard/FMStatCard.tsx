import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

type FMStatCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
};

export default function FMStatCard({
  title,
  value,
  subtitle,
}: FMStatCardProps) {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: 3,
        height: "100%",
      }}
    >
      <Typography
        variant="subtitle2"
        sx={{
          color: "text.secondary",
        }}
      >
        {title}
      </Typography>

      <Typography
        variant="h3"
        sx={{
          mt: 2,
          fontWeight: 700,
          color: "primary.main",
        }}
      >
        {value}
      </Typography>

      {subtitle && (
        <Box sx={{ mt: 2 }}>
          <Typography
            sx={{
              color: "text.secondary",
            }}
          >
            {subtitle}
          </Typography>
        </Box>
      )}
    </Paper>
  );
}