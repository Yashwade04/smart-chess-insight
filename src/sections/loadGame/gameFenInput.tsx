import { FormControl, TextField } from "@mui/material";

interface Props {
  fen: string;
  setFen: (fen: string) => void;
}

export default function GameFenInput({ fen, setFen }: Props) {
  return (
    <FormControl sx={{ m: 1, width: 600 }}>
      <TextField
        label="Enter FEN here..."
        placeholder="e.g. rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
        variant="outlined"
        value={fen}
        onChange={(e) => setFen(e.target.value)}
      />
    </FormControl>
  );
}
