import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ProtectedRoutes } from "../components/ProtectedRoutes";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { server } from "../../../tests/server";
import { http, HttpResponse } from "msw/http";

const SecretPage = () => {
  return <p>Secret Page</p>;
};
const LoginPage = () => {
  return <p>Login Page</p>;
};

describe("ProtectedRoutes", () => {
  const renderProtected = () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter initialEntries={["/secret"]}>
          <Routes>
            <Route
              path="/secret"
              element={<ProtectedRoutes children={<SecretPage />} />}
            ></Route>
            <Route path="/login" element={<LoginPage />}></Route>
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );
  };

  test("shows secret page if logged in", async () => {
    server.use(
      http.get("http://localhost:5000/api/v1/auth/me", async () => {
        return HttpResponse.json(
          {
            success: true,
            message: "User found",
            data: {
              user: {
                id: "",
                email: "",
                provider: "",
              },
            },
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
    renderProtected();
    expect(await screen.findByText("Secret Page")).toBeInTheDocument();
  });

  test("navigates to login page if logged out", async () => {
    server.use(
      http.get("http://localhost:5000/api/v1/auth/me", async () => {
        return HttpResponse.json(
          {
            success: false,
            message: "User not found",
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

    server.use(
      http.post("http://localhost:5000/api/v1/auth/refresh", async () => {
        return HttpResponse.json(
          {
            success: false,
            message: "User not found",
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
    renderProtected();
    expect(await screen.findByText("Login Page")).toBeInTheDocument();
  });
});
