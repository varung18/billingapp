import Menubar from "./components/Menubar/Menubar.tsx";
import {Navigate, Route, Routes, useLocation} from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard.tsx";
import ManageCategory from "./pages/ManageCategory/ManageCategory.tsx";
import Explore from "./pages/Explore/Explore.tsx";
import ManageUsers from "./pages/ManageUsers/ManageUsers.tsx";
import ManageItems from "./pages/ManageItems/ManageItems.tsx";
import {Toaster} from "react-hot-toast";
import Login from "./pages/Login/Login.tsx";
import OrderHistory from "./pages/OrderHistory/OrderHistory.tsx";
import {type ReactElement, useContext} from "react";
import {AppContext} from "./context/AppContext.tsx";
import NotFound from "./pages/NotFound/NotFound.tsx";

interface LoginRouteType {
    element: ReactElement;
}

interface ProtectedRouteType {
    element: ReactElement;
    allowedRoles?: string[];
}

const App = () => {
    const location = useLocation();
    const {auth} = useContext(AppContext);

    const LoginRoute = ({element} : LoginRouteType) => {
        if (auth.token) {
            return <Navigate to="/dashboard" replace/>
        }
        return element;
    }

    const ProtectedRoute =({element, allowedRoles}: ProtectedRouteType) => {
        if (!auth.token) {
            return <Navigate to="/login" replace/>
        }

        if (allowedRoles && auth.role && !allowedRoles.includes(auth.role)) {
            return <Navigate to="/dashboard" replace />
        }

        return element;
    }

    return (
        <div>
            {location.pathname !== "/login" && <Menubar />}
            <Toaster />
            <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/explore" element={<Explore />} />

                <Route path="/category" element={<ProtectedRoute element={<ManageCategory />} allowedRoles={['ROLE_ADMIN']} />} />
                <Route path="/users" element={<ProtectedRoute element={<ManageUsers />} allowedRoles={['ROLE_ADMIN']} />} />
                <Route path="/items" element={<ProtectedRoute element={<ManageItems />} allowedRoles={['ROLE_ADMIN']} />} />

                <Route path="/login" element={<LoginRoute element={<Login />} />} />
                <Route path="/orders" element={<OrderHistory />} />
                <Route path="/" element={<Dashboard />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </div>
    );
}

export default App;