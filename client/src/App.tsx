import { Route, Routes } from "react-router-dom";
import { Signup } from "./features/auth/pages/Signup";
import { NotFound } from "./pages/NotFound";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/signup" element={<Signup />}></Route>
        <Route path="*" element={<NotFound />}></Route>
      </Routes>
    </div>
  );
};

export default App;
