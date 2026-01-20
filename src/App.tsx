import { Route, Routes } from "react-router-dom";
import Layout from "@/Layout";
import PrivateRoute from "@/shared/provider/route-provider";

// AUTH
import LoginPage from "@/pages/login";

// DASHBOARD
import DashboardPage from "@/pages/dashboard";

// EDUCATION
import Courses from "@/pages/courses";
import Lessons from "@/pages/lessons";
import Groups from "@/pages/groups";

// ASSESSMENT
import Exams from "@/pages/exams";
import Tests from "@/pages/tests";

// USERS
import Students from "@/pages/students";
import Teachers from "@/pages/teachers";

// ADMINISTRATION (siz qo‘shgansiz)
import Roles from "@/pages/administration/roles";
import Users from "@/pages/administration/users";
import RolesForm from "@/pages/administration/roles/components/form";
import UserForm from "@/pages/administration/users/components/form";

// OTHER
import Chat from "@/pages/chat";
import Reports from "@/pages/reports";
import Schedule from "@/pages/schedule";
import Settings from "@/pages/settings";

const App: React.FC = () => {
    return (
        <Routes>
            {/* PUBLIC */}
            <Route path="/login" element={<LoginPage />} />

            {/* PRIVATE */}
            <Route element={<PrivateRoute />}>
                <Route path="/" element={<Layout />}>
                    {/* DASHBOARD */}
                    <Route index element={<DashboardPage />} />

                    {/* EDUCATION */}
                    <Route path="courses" element={<Courses />} />
                    <Route path="lessons" element={<Lessons />} />
                    <Route path="groups" element={<Groups />} />

                    {/* ASSESSMENT */}
                    <Route path="exams" element={<Exams />} />
                    <Route path="tests" element={<Tests />} />

                    {/* USERS */}
                    <Route path="students" element={<Students />} />
                    <Route path="teachers" element={<Teachers />} />

                    {/* ADMINISTRATION */}
                    <Route path="roles" element={<Roles />} />
                    <Route path="roles/create" element={<RolesForm />} />
                    <Route path="roles/edit/:id" element={<RolesForm />} />

                    <Route path="users" element={<Users />} />
                    <Route path="users/create" element={<UserForm />} />
                    <Route path="users/edit/:id" element={<UserForm />} />

                    {/* OTHER */}
                    <Route path="chat" element={<Chat />} />
                    <Route path="reports" element={<Reports />} />
                    <Route path="schedule" element={<Schedule />} />
                    <Route path="settings" element={<Settings />} />
                </Route>
            </Route>
        </Routes>
    );
};

export default App;
