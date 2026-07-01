import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignupForm from "./SignUpForm";
import LoginForm from "./LoginForm";
import DetailsForm from "./DetailsForm";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/signup" />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/details" element={<DetailsForm />} />
      </Routes>
    </BrowserRouter>
  );
}
