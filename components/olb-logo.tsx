import Image from "next/image"
import Link from "next/link"

export default function OLBLogo() {
  return (
    <Link href="/">
      <Image
        src="https://www.olb.de/privatkunden/onlinebanking/-/media/62d61fe4ef974773928ede3b4b7102ae.ashx?la=de-de"
        alt="OLB Logo"
        width={100}
        height={50}
        priority
        className="w-auto h-10 md:h-12"
      />
    </Link>
  )
}
