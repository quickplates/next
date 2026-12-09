import { Stack } from "@mantine/core";

import type { PageInput } from "./types";

export function Page({ children }: PageInput) {
  return (
    <Stack gap="xl" w="50%">
      {children}
    </Stack>
  );
}
