import FormContainer from "./components/FormContainers/Formcontainer";
import Header from "./components/Header";

function App() {
  return (
    <main className="min-h-screen p-6 bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center">
      <div className="rounded-lg w-full max-w-md shadow-lg">
        <Header />
        <FormContainer />
      </div>
    </main>
  );
}

export default App;

