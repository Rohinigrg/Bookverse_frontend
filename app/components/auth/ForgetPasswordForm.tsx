"use client";

import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "@/app/lib/dto/forget-password.dto";

export default function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgetPasswordDto>({
    resolver: classValidatorResolver(ForgetPasswordDto),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data: ForgetPasswordDto) => {
    alert(`Password reset request for ${data.email}. Ready to send to backend.`);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-4"
    >
      <div>
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your registered email"
          {...register("email")}
          className="w-full rounded-lg border p-3"
        />

        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-indigo-700 p-3 font-semibold text-white hover:bg-indigo-800"
      >
        Send Reset Link
      </button>
    </form>
  );
}