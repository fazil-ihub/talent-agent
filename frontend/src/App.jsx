import { useState } from "react";
import SetupForm from "./pages/SetupForm";
import Dashboard from "./pages/Dashboard";

export default function App() {

  const [data, setData] = useState(null);

  const handleReset = () => {
    setData(null);
  };

  return (
    <>
      {!data ? (
        <SetupForm onResult={setData} />
      ) : (
        <Dashboard data={data} onReset={handleReset} />
      )}
    </>
  )
}
