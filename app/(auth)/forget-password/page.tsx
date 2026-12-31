import ForgetPasswordForm from "@/app/components/auth/ForgetPasswordForm";
import Image from "next/image";

export default function ForgetPasswordPage() {
  return (
    <main className="min-h-screen bg-[#f3f0ed] flex items-center justify-center p-4">

      <div className="flex w-full max-w-4xl min-h-[460px] bg-white shadow-lg rounded-sm overflow-hidden">

        {/* Left Branding Section */}
        <div className="hidden md:flex w-[43%] bg-[#70451f] flex-col items-center justify-center text-white p-8">

        <div className="hidden md:flex w-[43%] bg-[#70451f] flex-col items-center justify-center text-white">
            <Image
              src="/images/bookverse-logo.png"
              alt="BookVerse Logo"
              width={120}
              height={120}
            />
          </div>

          <h1 className="text-2xl font-bold">
            BookVerse
          </h1>

          <p className="text-sm mt-2">
            Great Books, Better Days!
          </p>

        </div>

        {/* Right Form Section */}
        <div className="flex-1 flex items-center justify-center p-8 md:p-12">

          <div className="w-full max-w-sm">

            <h2 className="text-2xl font-bold text-[#56371f]">
              Forgot Password?
            </h2>

            <p className="text-sm text-gray-500 mt-2 mb-8">
            </p>

            <ForgetPasswordForm />

            <p className="text-center text-sm text-gray-600 mt-6">
              Remember your password?{" "}
              <a
                href="/login"
                className="font-semibold text-[#70451f] hover:underline"
              >
                Login
              </a>
            </p>

          </div>

        </div>
      </div>
    </main>
  );
}