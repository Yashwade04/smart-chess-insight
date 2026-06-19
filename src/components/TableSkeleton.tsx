import { Box, Skeleton, Stack } from "@mui/material";

export default function TableSkeleton() {
  return (
    <Stack gap={2} width="100%" maxWidth={1100} margin="0 auto" mt={4}>
      {/* Header bar placeholder */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Skeleton variant="text" width={200} height={32} />
        <Skeleton
          variant="rectangular"
          width={120}
          height={36}
          sx={{ borderRadius: 1 }}
        />
      </Box>

      {/* Row count placeholder */}
      <Skeleton variant="text" width={150} height={20} />

      {/* Table grid skeleton */}
      <Stack
        gap={1}
        border="1px solid"
        borderColor="divider"
        borderRadius={2}
        p={2}
      >
        {/* Table header row */}
        <Box
          display="flex"
          gap={2}
          pb={1}
          borderBottom="1px solid"
          borderColor="divider"
        >
          <Skeleton variant="rectangular" width="20%" height={24} />
          <Skeleton variant="rectangular" width="20%" height={24} />
          <Skeleton variant="rectangular" width="15%" height={24} />
          <Skeleton variant="rectangular" width="15%" height={24} />
          <Skeleton variant="rectangular" width="15%" height={24} />
          <Skeleton variant="rectangular" width="15%" height={24} />
        </Box>

        {/* Table rows */}
        {[1, 2, 3, 4, 5].map((val) => (
          <Box
            key={val}
            display="flex"
            gap={2}
            py={1.5}
            borderBottom={val < 5 ? "1px solid" : "none"}
            borderColor="divider"
          >
            <Skeleton variant="rounded" width="20%" height={20} />
            <Skeleton variant="rounded" width="20%" height={20} />
            <Skeleton variant="rounded" width="15%" height={20} />
            <Skeleton variant="rounded" width="15%" height={20} />
            <Skeleton variant="rounded" width="15%" height={20} />
            <Skeleton variant="rounded" width="15%" height={20} />
          </Box>
        ))}
      </Stack>
    </Stack>
  );
}
