import { CssBaseline, ThemeProvider } from "@mui/material";
import { PropsWithChildren, useMemo } from "react";
import NavBar from "./NavBar";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { createAppTheme } from "@/theme/theme";
import { ErrorBoundary } from "@/components/ErrorBoundary";

export default function Layout({ children }: PropsWithChildren) {
  const [useDarkMode, setDarkMode] = useLocalStorage("useDarkMode", true);

  const theme = useMemo(() => createAppTheme(!!useDarkMode), [useDarkMode]);

  if (useDarkMode === null) return null;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NavBar
        darkMode={useDarkMode}
        switchDarkMode={() => setDarkMode((val) => !val)}
      />
      <main style={{ margin: "2em 2vw" }}>
        <ErrorBoundary>{children}</ErrorBoundary>
      </main>
    </ThemeProvider>
  );
}
