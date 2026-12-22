import { Suspense } from "react";
import { Show, SignInButton, SignUpButton, SignOutButton } from "@clerk/nextjs";
import Link from "next/link";
import { TrophyIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navigation() {
  return (
    <nav className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur">
      <Link
        href="/chat"
        className="flex items-center gap-2 font-semibold tracking-tight"
      >
        <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <TrophyIcon className="size-4" />
        </span>
        Contest Coach
      </Link>
      <div className="flex items-center gap-1 sm:gap-2">
        <ThemeToggle />
        <Suspense fallback={null}>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button size="sm">Sign Up</Button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <SignOutButton mode="modal">
              <Button variant="outline" size="sm">
                Sign Out
              </Button>
            </SignOutButton>
          </Show>
        </Suspense>
      </div>
    </nav>
  );
}
