// src/App.tsx
import {BrowserRouter, Routes, Route} from "react-router-dom";
import AdminLayout from "./Layout";
import DashboardPage from "./pages/Dashboard";
import ObjectsPage from "./pages/Objects";
import BlocksPage from "./pages/Blocks";
import ApartmentsPage from "./pages/Apartments";
import ClientsPage from "./pages/Clients";
import ContractsPage from "./pages/Contracts";
import PaymentsPage from "./pages/Payments";
import SettingsPage from "./pages/Settings";
import LoginPage from "./pages/Auth";


const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage/>}/>
                <Route element={<AdminLayout/>}>
                    <Route path="/" element={<DashboardPage/>}/>
                    <Route path="/objects" element={<ObjectsPage/>}/>
                    <Route path="/blocks" element={<BlocksPage/>}/>
                    <Route
                        path="/apartments"
                        element={<ApartmentsPage/>}
                    />
                    <Route path="/clients" element={<ClientsPage/>}/>
                    <Route
                        path="/contracts"
                        element={<ContractsPage/>}
                    />
                    <Route path="/payments" element={<PaymentsPage/>}/>
                    <Route path="/settings" element={<SettingsPage/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default App;
