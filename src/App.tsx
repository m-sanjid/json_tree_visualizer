import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Container } from "./components/Container";
import JsonVisualizer from "./components/Visualizer";
import { ThemeProvider } from "./components/ThemeProvider";

const App = () => {
  return (
    <ThemeProvider>
      <div>
        <Header />
        <main className="h-full min-h-[calc(100vh-10rem)]">
          <Container className="my-10 h-full">
            <JsonVisualizer />
          </Container>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
