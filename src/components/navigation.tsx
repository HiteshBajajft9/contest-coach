import { Suspense } from "react";
import {
  Show,
  SignInButton,
  SignUpButton,
  SignOutButton,
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export function Navigation() {
  return (
    <nav className="flex items-center justify-between border-b p-4">
      <div className="text-lg font-bold">My RAG chatbot App</div>
      <div className="space-x-4">
        <Suspense fallback={null}>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button variant="ghost">Sign In</Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button>Sign Up</Button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <SignOutButton mode="modal">
              <Button variant="outline">Sign Out</Button>
            </SignOutButton>
          </Show>
        </Suspense>
      </div>
    </nav>
  );
}