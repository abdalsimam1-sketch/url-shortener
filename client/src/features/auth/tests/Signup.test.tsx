import { render, screen } from "@testing-library/react";
import { Signup } from "../pages/Signup";
import { describe, test, expect } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { server } from "../../../tests/server";
import { http, HttpResponse } from "msw/http";
import { Toaster } from "react-hot-toast";

describe("Signup", () => {
  const renderSignup = () =>
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter>
          <Signup />
          <Toaster />
        </MemoryRouter>
      </QueryClientProvider>,
    );

  test("shows signup form with all input fields and signup button", () => {
    renderSignup();

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Confirm Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Signup" })).toBeInTheDocument();
  });

  test("shows error on submitting empty signup form", async () => {
    const user = userEvent.setup();

    renderSignup();

    await user.click(screen.getByRole("button", { name: "Signup" }));

    expect(await screen.findByText("Email is required")).toBeInTheDocument();
    expect(await screen.findByText("Password is required")).toBeInTheDocument();
    expect(
      await screen.findByText("Confirm Password is required"),
    ).toBeInTheDocument();
  });

  test("shows error when password and confirm password are not a match", async () => {
    const user = userEvent.setup();
    renderSignup();

    await user.type(screen.getByLabelText("Password"), "Signup123$#");
    await user.type(
      screen.getByLabelText("Confirm Password"),
      "Signup123$#WrongPassword",
    );
    await user.click(screen.getByRole("button", { name: "Signup" }));
    expect(
      await screen.findByText("Passwords do not match"),
    ).toBeInTheDocument();
  });

  test("accepts valid form submission", async () => {
    const user = userEvent.setup();

    let body: unknown;
    server.use(
      http.post(
        "http://localhost:5000/api/v1/auth/signup",
        async ({ request }) => {
          body = await request.json();

          return HttpResponse.json(
            {
              success: true,
              message: "Signup successful",
              data: {},
            },
            {
              status: 201,
              headers: {
                "Access-Control-Allow-Origin": window.location.origin,
                "Access-Control-Allow-Credentials": "true",
              },
            },
          );
        },
      ),
    );

    renderSignup();

    await user.type(screen.getByLabelText("Email"), "signup@example.com");
    await user.type(screen.getByLabelText("Password"), "SignupPassword123$#");
    await user.type(
      screen.getByLabelText("Confirm Password"),
      "SignupPassword123$#",
    );

    await user.click(screen.getByRole("button", { name: "Signup" }));

    expect(await screen.findByText("Signup successful")).toBeInTheDocument();
    expect(body).toEqual({
      email: "signup@example.com",
      password: "SignupPassword123$#",
      confirmPassword: "SignupPassword123$#",
    });
  });

  test("rejects duplicate email signup", async () => {
    const user = userEvent.setup();

    server.use(
      http.post("http://localhost:5000/api/v1/auth/signup", () => {
        return HttpResponse.json(
          {
            success: false,
            message: "Email already in use",
            data: {},
          },
          {
            status: 409,
            headers: {
              "Access-Control-Allow-Origin": window.location.origin,
              "Access-Control-Allow-Credentials": "true",
            },
          },
        );
      }),
    );

    renderSignup();

    await user.type(screen.getByLabelText("Email"), "signup@example.com");
    await user.type(screen.getByLabelText("Password"), "SignupPassword123$#");
    await user.type(
      screen.getByLabelText("Confirm Password"),
      "SignupPassword123$#",
    );

    await user.click(screen.getByRole("button", { name: "Signup" }));

    expect(await screen.findByText("Email already in use")).toBeInTheDocument();
  });
});
