import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/wim100")({
  component: () => <Outlet />,
});
