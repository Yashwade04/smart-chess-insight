import { Box, CircularProgress, Typography } from "@mui/material";
import { Icon } from "@iconify/react";

interface LoadingScreenProps {
  message?: string;
}

export default function LoadingScreen({
  message = "Loading Smart Chess Insight...",
}: LoadingScreenProps) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="70vh"
      gap={3}
    >
      <Box
        position="relative"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <CircularProgress
          size={80}
          thickness={3}
          sx={{
            color: "primary.main",
          }}
        />
        <Box
          position="absolute"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Icon
            icon="fa6-solid:chess-knight"
            width={36}
            style={{ color: "#5d9948" }}
          />
        </Box>
      </Box>
      <Typography
        variant="h6"
        color="text.secondary"
        fontWeight={500}
        sx={{
          animation: "pulse 1.8s infinite ease-in-out",
          "@keyframes pulse": {
            "0%, 100%": { opacity: 0.6 },
            "50%": { opacity: 1 },
          },
        }}
      >
        {message}
      </Typography>
    </Box>
  );
}
