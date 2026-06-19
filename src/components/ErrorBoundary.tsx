import { Component, ErrorInfo, PropsWithChildren, ReactNode } from "react";
import { Box, Button, Typography } from "@mui/material";
import { Icon } from "@iconify/react";

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<
  PropsWithChildren<{ fallback?: ReactNode }>,
  ErrorBoundaryState
> {
  constructor(props: PropsWithChildren<{ fallback?: ReactNode }>) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          minHeight="60vh"
          gap={3}
          p={4}
        >
          <Icon icon="mdi:alert-circle-outline" width={64} color="#f44336" />
          <Typography variant="h5" fontWeight={600}>
            Something went wrong
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            textAlign="center"
            maxWidth={500}
          >
            An unexpected error occurred. Try refreshing the page. If the
            problem persists, try clearing your browser cache.
          </Typography>
          <Button
            variant="contained"
            onClick={() => window.location.reload()}
            startIcon={<Icon icon="mdi:refresh" />}
          >
            Refresh Page
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}
