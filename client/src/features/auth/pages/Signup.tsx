import { Input } from "../../../components/Input";
import { SubmitButton } from "../../../components/SubmitButton";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { SignupFormType } from "../auth.types";
import { useSignup } from "../hooks/useSignup";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormType>();

  const { signupMutation } = useSignup();

  const onSubmit = (signupForm: SignupFormType) => {
    signupMutation.mutate(signupForm, {
      onSuccess: () => {
        setTimeout(() => {
          navigate("/login");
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
        <h1 className="text-heading text-purple-950">Signup</h1>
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
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
                message:
                  "Use 8+ characters with upper, lower, number and symbol.",
              },
            })}
            error={errors.password?.message}
          />
          <Input
            type="password"
            label="Confirm Password"
            placeholder="********"
            {...register("confirmPassword", {
              required: "Confirm Password is required",
              validate: (confirmPassword, signupForm) => {
                return (
                  confirmPassword === signupForm.password ||
                  "Passwords do not match"
                );
              },
            })}
            error={errors.confirmPassword?.message}
          />
          <SubmitButton
            label={signupMutation.isPending ? "Signing up..." : "Signup"}
            disabled={signupMutation.isPending}
          />{" "}
          <p className="mx-auto text-captions">
            Already have an account?{" "}
            <Link
              to="/login"
              className="underline font-bold text-purple-900 italic"
            >
              Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};
