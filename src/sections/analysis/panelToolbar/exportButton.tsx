import { useState } from "react";
import {
  Grid2 as Grid,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { useAtomValue } from "jotai";
import { gameAtom } from "../states";

export default function ExportButton() {
  const game = useAtomValue(gameAtom);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCopyPgn = async () => {
    handleClose();
    try {
      await navigator.clipboard.writeText(game.pgn());
    } catch (err) {
      console.error("Failed to copy PGN:", err);
    }
  };

  const handleDownloadPgn = () => {
    handleClose();
    try {
      const headers = game.header();
      const whiteName = headers.White || "White";
      const blackName = headers.Black || "Black";
      const date =
        headers.Date ||
        new Date().toISOString().split("T")[0].replaceAll("-", ".");
      const fileName = `${whiteName}_vs_${blackName}_${date}.pgn`.replace(
        /[^a-zA-Z0-9_.-]/g,
        "_"
      );

      const element = document.createElement("a");
      const file = new Blob([game.pgn()], { type: "text/plain;charset=utf-8" });
      element.href = URL.createObjectURL(file);
      element.download = fileName;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } catch (err) {
      console.error("Failed to download PGN:", err);
    }
  };

  const pgnLength = game.history().length;

  return (
    <Grid>
      <Tooltip title="Export PGN">
        <span>
          <IconButton
            onClick={handleClick}
            disabled={pgnLength === 0}
            sx={{ paddingX: 1.2, paddingY: 0.5 }}
            aria-controls={open ? "export-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
          >
            <Icon icon="ri:share-box-line" />
          </IconButton>
        </span>
      </Tooltip>
      <Menu
        id="export-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "export-button",
        }}
      >
        <MenuItem onClick={handleCopyPgn}>
          <ListItemIcon>
            <Icon icon="ri:file-copy-line" width={20} />
          </ListItemIcon>
          <ListItemText>Copy PGN to clipboard</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDownloadPgn}>
          <ListItemIcon>
            <Icon icon="ri:download-line" width={20} />
          </ListItemIcon>
          <ListItemText>Download PGN file</ListItemText>
        </MenuItem>
      </Menu>
    </Grid>
  );
}
