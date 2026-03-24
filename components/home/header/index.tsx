import { Button } from "@/components/ui/button"
import { Nav } from "./Nav"
import Link from "next/link"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import Logo from "./Logo"
import { MobileNav } from "./MobileNav"

function NavBar() {
  return (
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
      <div className="hidden md:block">
        <Logo />
      </div>
      <div className="hidden md:block">
        <Nav />
      </div>
      <div className="hidden gap-4 md:flex">
        <AnimatedThemeToggler className="rounded-sm px-2 hover:bg-gray-200" />
        <Button asChild></Button>
        <Button asChild>
          <Link href={"/"}>Get API Key</Link>
        </Button>
      </div>

      {/*Mobile Nav*/}
      <div className="flex w-full justify-between md:hidden">
        <Link href={"/"}>
          <Logo />
        </Link>
        <MobileNav />
      </div>
    </nav>
  )
}

export default NavBar
