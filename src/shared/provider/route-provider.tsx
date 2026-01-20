import {Navigate, Outlet} from "react-router-dom";
import {useMe} from "@/hooks/useMe";
import {Spinner} from "@/components/ui/spinner.tsx";

const PrivateRoute = () => {
    const {currentUser, isLoading} = useMe();

    if (isLoading) return <div className="w-full h-screen flex items-center justify-center"><Spinner className="size-6"/></div>;

    if (!currentUser) {
        return <Navigate to="/login" replace/>;
    }

    return <Outlet/>;
};

export default PrivateRoute;
