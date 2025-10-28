import { Braces } from "lucide-react";
import { Container } from "./Container";
import { ModeToggle } from "./ThemeToggle";

export const Header = () => {
  return (
    <header className="bg-card/70 sticky top-0 z-40 w-full border-b backdrop-blur-md">
      <Container>
        <div className="flex items-center justify-between py-4">
          <h1 className="text-foreground flex items-center gap-2 text-xl font-medium tracking-tight sm:text-2xl">
            <span className="font-semibold">JSON</span>Tree Visualizer{" "}
            <Braces />
          </h1>
          <ModeToggle />
        </div>
      </Container>
    </header>
  );
};
