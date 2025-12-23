import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <>
      <div>
        <div className="flex w-full h-16 items-center justify-center">
          <Link href="/" className="cursor-pointer">
            <Image
              width={100}
              height={100}
              src="/mobile UI/nv-logo.png"
              alt="navlogo"
              className="h-5 w-20 md:h-5 md:w-30"
            />
          </Link>
        </div>
      </div>
    </>
  );
}
