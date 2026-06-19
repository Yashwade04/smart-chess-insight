import { usePlayersNames } from "@/hooks/usePlayerNames";
import {
  Box,
  Card,
  CardContent,
  Divider,
  Grid2 as Grid,
  Grid2Props as GridProps,
  Typography,
} from "@mui/material";
import { gameAtom, gameEvalAtom } from "@/sections/analysis/states";
import { useAtomValue } from "jotai";
import MovesClassificationsRecap from "@/sections/analysis/panelBody/classificationTab/movesClassificationsRecap";

export default function SummaryTab(props: GridProps) {
  const { whiteName, blackName } = usePlayersNames(gameAtom);
  const gameEval = useAtomValue(gameEvalAtom);

  if (props.hidden) {
    return null;
  }

  if (!gameEval) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="15rem"
      >
        <Typography color="text.secondary">
          Please run analysis first to see the summary dashboard.
        </Typography>
      </Box>
    );
  }

  const whiteAccuracy = gameEval.accuracy.white;
  const blackAccuracy = gameEval.accuracy.black;

  return (
    <Grid
      container
      spacing={3}
      justifyContent="center"
      alignItems="stretch"
      sx={{
        overflowY: "auto",
        maxHeight: { lg: "calc(95vh - 280px)", xs: "600px" },
        padding: 2,
        scrollbarWidth: "thin",
      }}
      {...props}
    >
      {/* Accuracy Cards Side by Side */}
      <Grid size={{ xs: 12, md: 6 }}>
        <Card
          sx={{
            height: "100%",
            background: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(5px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              align="center"
              gutterBottom
              color="text.secondary"
            >
              White Performance
            </Typography>
            <Typography
              variant="subtitle1"
              align="center"
              noWrap
              fontWeight="bold"
              sx={{ mb: 2 }}
            >
              {whiteName || "White"}
            </Typography>
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              my={2}
            >
              <Box
                sx={{
                  position: "relative",
                  display: "inline-flex",
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background: `conic-gradient(#5d9948 ${whiteAccuracy}%, #424242 0)`,
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                }}
              >
                <Box
                  sx={{
                    width: 84,
                    height: 84,
                    borderRadius: "50%",
                    backgroundColor: "background.paper",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography variant="h4" fontWeight="bold">
                    {whiteAccuracy.toFixed(0)}%
                  </Typography>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Card
          sx={{
            height: "100%",
            background: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(5px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              align="center"
              gutterBottom
              color="text.secondary"
            >
              Black Performance
            </Typography>
            <Typography
              variant="subtitle1"
              align="center"
              noWrap
              fontWeight="bold"
              sx={{ mb: 2 }}
            >
              {blackName || "Black"}
            </Typography>
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              my={2}
            >
              <Box
                sx={{
                  position: "relative",
                  display: "inline-flex",
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background: `conic-gradient(#2196f3 ${blackAccuracy}%, #424242 0)`,
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                }}
              >
                <Box
                  sx={{
                    width: 84,
                    height: 84,
                    borderRadius: "50%",
                    backgroundColor: "background.paper",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography variant="h4" fontWeight="bold">
                    {blackAccuracy.toFixed(0)}%
                  </Typography>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={12}>
        <Divider sx={{ my: 1 }} />
      </Grid>

      {/* Classifications Recap Table */}
      <Grid size={12} display="flex" justifyContent="center">
        <Box
          width="100%"
          sx={{ p: 1, display: "flex", justifyContent: "center" }}
        >
          <MovesClassificationsRecap />
        </Box>
      </Grid>
    </Grid>
  );
}
