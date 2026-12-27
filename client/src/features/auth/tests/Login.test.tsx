import { Login } from "../pages/Login";
import { describe, test, expect } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { Toaster } from "react-hot-toast";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { server } from "../../../tests/server";
import { http, HttpResponse } from "msw/http";

describe("Login", () => {
  const renderLogin = () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter>
          <Login />
          <Toaster />
        </MemoryRouter>
      </QueryClientProvider>,
    );
  };

  test("shows login form with all its fields and button", () => {
    renderLogin();

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Login" })).toBeInTheDocument();
  });

  test("shows error when empty form is submitted", async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(await screen.findByText("Email is required")).toBeInTheDocument();
    expect(await screen.findByText("Password is required")).toBeInTheDocument();
  });

  test("accepts login with valid user details", async () => {
    const user = userEvent.setup();
    server.use(
      http.post("http://localhost:5000/api/v1/auth/login", async () => {
        return HttpResponse.json(
          {
            success: true,
            message: "Login successful",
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

    renderLogin();

    await user.type(screen.getByLabelText("Email"), "login@example.com");
    await user.type(screen.getByLabelText("Password"), "LoginPassword123$#");
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(await screen.findByText("Login successful")).toBeInTheDocument();
  });

  test("rejects wrong password ", async () => {
    const user = userEvent.setup();
    server.use(
      http.post("http://localhost:5000/api/v1/auth/login", async () => {
        return HttpResponse.json(
          {
            success: false,
            message: "Invalid credentials",
            data: {},
          },
          {
            status: 401,
            headers: {
              "Access-Control-Allow-Origin": window.location.origin,
              "Access-Control-Allow-Credentials": "true",
            },
          },
        );
      }),
    );

    renderLogin();

    await user.type(screen.getByLabelText("Email"), "login@example.com");
    await user.type(screen.getByLabelText("Password"), "LoginPassword123$#");
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(await screen.findByText("Invalid credentials")).toBeInTheDocument();
  });
});
