import { FormRenderer } from "./components/form/FormRenderer/FormRenderer";
import { exampleSchema } from "./engine/schema/exampleSchema";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <FormRenderer schema={exampleSchema} />
      app loaded
      
    </div>
  );
}

export default App;
