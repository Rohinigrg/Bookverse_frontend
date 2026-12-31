import RegisterForm from "@/app/components/auth/RegisterForm";
import Image from "next/image";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#f3f0ed] flex items-center justify-center p-4">
      <div className="flex w-full max-w-4xl min-h-[560px] bg-white shadow-lg overflow-hidden">

        {/* Left side */}
        <div className="hidden md:flex w-[43%] bg-[#70451f] flex-col items-center justify-center text-white">
          <div className="mb-4">
            <Image
              src="/images/bookverse-logo.png"
              alt="BookVerse Logo"
              width={120}
              height={120}
            />
          </div>

          <h1 className="text-2xl font-bold">BookVerse</h1>
          <p className="text-sm mt-2">Great Books, Better Days!</p>
        </div>

        {/* Right side */}
        <div className="flex-1 flex items-center justify-center p-8 md:p-10">
          <div className="w-full max-w-sm">
            <h2 className="text-2xl font-bold text-[#56371f]">
              Create Your Account
            </h2>

            <p className="text-sm text-gray-500 mt-2 mb-6">
              Fill all the details to get started.
            </p>

            <RegisterForm />

            <p className="text-center text-sm text-gray-600 mt-5">
              Already have an account?{" "}
              <a href="/login" className="font-semibold text-[#70451f]">
                Login
              </a>
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}