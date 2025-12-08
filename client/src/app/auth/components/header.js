import Image from "next/image";

export default function Header() {
  return (
    <>
      <div>
        <div className="flex w-full h-3">
          <Image
            width={100}
            height={100}
            src="/mobile UI/nv-logo.png"
            alt="navlogo"
            className="h-5 w-20 md:h-5 md:w-30"
          />
        </div>
      </div>
    </>
  );
}
