import { Route, Routes } from "react-router-dom";
import { Signup } from "./features/auth/pages/Signup";
import { Login } from "./features/auth/pages/Login";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/signup" element={<Signup />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="*" element={<NotFound />}></Route>
      </Routes>
    </div>
  );
};

export default App;
