import Box from "@mui/material/Box";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";

type FMTableProps = {
  rows: any[];
  columns: GridColDef[];
};

export default function FMTable({
  rows,
  columns,
}: FMTableProps) {
  return (
    <Box sx={{ height: 520, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[5, 10, 25]}
        disableRowSelectionOnClick
      />
    </Box>
  );
}