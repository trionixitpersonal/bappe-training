import Image from "next/image";

import { SignupForm } from "@/components/signup-form";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function SignupPage() {
  return (
    <div className="grid h-full lg:grid-cols-2">
      <div className="flex flex-col p-4 md:p-6 overflow-y-auto">
        <div className="flex flex-1 items-center justify-center min-h-0">
          <div className="w-full max-w-xs">
            <SignupForm />
          </div>
        </div>
      </div>
      <div className="bg-muted relative hidden lg:block h-full overflow-hidden">
        <Image
          width={450}
          height={550}
          src="/imgs/sign-up-bg.jpg"
          alt="Image"
          className="h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}
