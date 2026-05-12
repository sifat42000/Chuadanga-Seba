import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans selection:bg-teal-100 selection:text-teal-900">
        <AppRoutes />
      </div>
    </Router>
  );
}
