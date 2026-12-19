import Image from "next/image";
import Link from "next/link";

/** The logo artwork is white and gold, so use it on plum backgrounds only. */
export function Logo({ className = "h-11 w-auto" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Shivsagar Tours, home">
      <Image src="/media/logo.png" alt="Shivsagar Tours" width={887} height={370} className={className} priority />
    </Link>
  );
}
