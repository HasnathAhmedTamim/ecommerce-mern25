import { Button } from "./components/ui/button";

function App() {
  return (
    <>
      <div>
        <h1 className="font-extrabold text-4xl text-red-600">Hello</h1>
        <div className="flex flex-wrap items-center gap-2 md:flex-row">
          <Button variant="outline">Button</Button>
        </div>
      </div>
    </>
  );
}

export default App;
