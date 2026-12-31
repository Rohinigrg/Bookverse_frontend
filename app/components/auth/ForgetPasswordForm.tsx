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
    className="flex flex-col gap-5"
  >
    <div>
      <label className="block text-sm font-medium text-[#56371f] mb-2">
        Email Address
      </label>

      <input
        type="email"
        placeholder="Enter your registered email"
        {...register("email")}
        className="w-full rounded-md border border-gray-300 p-3 text-sm outline-none focus:border-[#70451f]"
      />

      {errors.email && (
        <p className="text-sm text-red-500 mt-1">
          {errors.email.message}
        </p>
      )}
    </div>

    <button
      type="submit"
      disabled={isSubmitting}
      className="w-full rounded-lg bg-[#70451f] p-3 font-semibold text-white hover:bg-[#56371f]"
    >
      Send Reset Link
    </button>
  </form>
);
}