import { Input } from "../../../components/Input";
import { SubmitButton } from "../../../components/SubmitButton";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { LoginFormType } from "../auth.types";
import { useLogin } from "../hooks/useLogin";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormType>();

  const { loginMutation } = useLogin();

  const onSubmit = (loginForm: LoginFormType) => {
    loginMutation.mutate(loginForm, {
      onSuccess: () => {
        setTimeout(() => {
          navigate("/");
        }, 1500);
      },
    });
  };

  return (
    <div className="flex justify-center items-center h-screen bg-purple-50">
      <form
        className="border border-gray-300 w-[min(95vw,500px)] p-4 rounded bg-white"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h1 className="text-heading text-purple-950">Login</h1>
        <div className="flex flex-col gap-3">
          <Input
            type="email"
            label="Email"
            placeholder="johndoe@example.com"
            {...register("email", {
              required: "Email is required",
            })}
            error={errors.email?.message}
          />
          <Input
            type="password"
            label="Password"
            placeholder="********"
            {...register("password", {
              required: "Password is required",
            })}
            error={errors.password?.message}
          />
          <SubmitButton
            label={loginMutation.isPending ? "Logging in..." : "Login"}
            disabled={loginMutation.isPending}
          />{" "}
          <p className="mx-auto text-captions">
            Already have an account?{" "}
            <Link
              to="/signup"
              className="underline font-bold text-purple-900 italic"
            >
              Signup
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};
