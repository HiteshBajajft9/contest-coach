import { Show, SignInButton, SignOutButton, SignUpButton } from "@clerk/nextjs";
import { TrophyIcon } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export function Navigation() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95">
      <nav
        aria-label="Primary"
        className="flex h-14 w-full items-center justify-between gap-2 px-3 sm:px-4"
      >
        <Link
          href="/chat"
          className="group flex min-w-0 items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <span
            aria-hidden="true"
            className="flex size-7 shrink-0 -rotate-2 items-center justify-center rounded-sm border-[1.5px] border-foreground bg-card text-foreground shadow-[2px_2px_0_0_var(--border)] transition-transform duration-150 group-hover:rotate-0 group-hover:bg-foreground group-hover:text-background"
          >
            <TrophyIcon className="size-3.5" strokeWidth={2.2} />
          </span>
          <span className="truncate font-heading text-[1.35rem] leading-none font-normal tracking-[-0.01em] text-foreground sm:text-[1.55rem]">
            Contest Coach
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Suspense fallback={null}>
            <Show when="signed-out">
              <SignInButton mode="modal">
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-sm px-2 text-xs text-foreground hover:bg-accent sm:px-2.5 sm:text-[0.8rem]"
                >
                  Sign In
                </Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button
                  size="sm"
                  className="rounded-sm border border-primary px-2.5 text-xs shadow-[2px_2px_0_0_var(--border)] sm:px-3 sm:text-[0.8rem]"
                >
                  Sign Up
                </Button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <SignOutButton>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-sm border-foreground/30 bg-card px-2.5 text-xs hover:bg-accent sm:px-3 sm:text-[0.8rem]"
                >
                  Sign Out
                </Button>
              </SignOutButton>
            </Show>
          </Suspense>
        </div>
      </nav>
    </header>
  );
}
