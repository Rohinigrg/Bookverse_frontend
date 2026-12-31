
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Eye, EyeOff } from "lucide-react";
import { RegisterDto } from "@/app/lib/dto/register.dto";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({
    resolver: classValidatorResolver(RegisterDto),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: RegisterDto) => {
  alert(`Welcome to BookVerse, ${data.name}!`);
  router.push("/dashboard");
};

const router = useRouter();
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-3 font-[family-name:var(--font-alice)]"
    >
      {/* Full Name */}
      <div>
        <label className="mb-1 block text-sm text-[#56371f]">
          Full Name
        </label>

        <input
          type="text"
          placeholder="Enter your full name"
          {...register("name")}
          className="w-full rounded-md border border-gray-300 p-2.5 text-sm outline-none focus:border-[#70451f]"
        />

        {errors.name && (
          <p className="mt-1 text-xs text-red-500">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Username */}
      <div>
        <label className="mb-1 block text-sm text-[#56371f]">
          Username
        </label>

        <input
          type="text"
          placeholder="Choose your username"
          {...register("username")}
          className="w-full rounded-md border border-gray-300 p-2.5 text-sm outline-none focus:border-[#70451f]"
        />

        {errors.username && (
          <p className="mt-1 text-xs text-red-500">
            {errors.username.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="mb-1 block text-sm text-[#56371f]">
          Email
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          {...register("email")}
          className="w-full rounded-md border border-gray-300 p-2.5 text-sm outline-none focus:border-[#70451f]"
        />

        {errors.email && (
          <p className="mt-1 text-xs text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <label className="mb-1 block text-sm text-[#56371f]">
          Password
        </label>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            {...register("password")}
            className="w-full rounded-md border border-gray-300 p-2.5 pr-10 text-sm outline-none focus:border-[#70451f]"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#70451f]"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {errors.password && (
          <p className="mt-1 text-xs text-red-500">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Confirm Password */}
      <div>
        <label className="mb-1 block text-sm text-[#56371f]">
          Confirm Password
        </label>

        <div className="relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            {...register("confirmPassword")}
            className="w-full rounded-md border border-gray-300 p-2.5 pr-10 text-sm outline-none focus:border-[#70451f]"
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#70451f]"
            aria-label={
              showConfirmPassword ? "Hide password" : "Show password"
            }
          >
            {showConfirmPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>

        {errors.confirmPassword && (
          <p className="mt-1 text-xs text-red-500">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      {/* Register Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 w-full rounded-lg bg-[#70451f] p-3 font-semibold text-white hover:bg-[#56371f] disabled:opacity-60"
      >
        Register
      </button>
    </form>
  );
}
