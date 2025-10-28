import { Container } from "./Container";

export const Footer = () => {
    return (
        <footer className="bg-card/70 supports-backdrop-filter:bg-card/60 w-full border-t backdrop-blur">
            <Container>
                <div className="text-muted-foreground flex items-center justify-between py-4 text-sm">
                    <p>
                        Built with{" "}
                        <span className="text-primary font-semibold">@xyflow/react</span>
                    </p>
                    <div className="flex items-center gap-3">
                        <a
                            className="hover:text-foreground underline-offset-4 hover:underline"
                            href="https://github.com/m-sanjid/json_tree_visualizer"
                            target="_blank"
                            rel="noreferrer"
                        >
                            GitHub
                        </a>
                        <a
                            className="hover:text-foreground underline-offset-4 hover:underline"
                            href="https://xyflow.com/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            XYFlow
                        </a>
                    </div>
                </div>
            </Container>
        </footer>
    );
};
