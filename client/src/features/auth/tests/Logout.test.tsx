import { test, describe, expect } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { LogoutButton } from "../components/LogoutButton";
import { server } from "../../../tests/server";
import { http, HttpResponse } from "msw/http";

describe("Logout", () => {
  const renderLogout = () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(["me"], { name: "test" });
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <LogoutButton />
          <Toaster />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    return queryClient;
  };
  test("logs the user out on click", async () => {
    const user = userEvent.setup();
    const queryClient = renderLogout();

    server.use(
      http.post("http://localhost:5000/api/v1/auth/logout", async () => {
        return HttpResponse.json(
          {
            success: true,
            message: "Logout successful",
            data: {},
          },
          {
            status: 200,
            headers: {
              "Access-Control-Allow-Origin": window.location.origin,
              "Access-Control-Allow-Credentials": "true",
            },
          },
        );
      }),
    );
    await user.click(screen.getByRole("button", { name: "Logout" }));

    expect(await screen.findByText("Logout successful")).toBeInTheDocument();
    expect(queryClient.getQueryData(["me"])).toBeNull();
  });
  test("shows an error when logout fails", async () => {
    const user = userEvent.setup();
    const queryClient = renderLogout();

    server.use(
      http.post("http://localhost:5000/api/v1/auth/logout", async () => {
        return HttpResponse.json(
          {
            success: false,
            message: "Logout failed",
            data: {},
          },
          {
            status: 500,
            headers: {
              "Access-Control-Allow-Origin": window.location.origin,
              "Access-Control-Allow-Credentials": "true",
            },
          },
        );
      }),
    );
    await user.click(screen.getByRole("button", { name: "Logout" }));

    expect(await screen.findByText("Logout failed")).toBeInTheDocument();
    expect(queryClient.getQueryData(["me"])).toEqual({
      name: "test",
    });
  });
});
