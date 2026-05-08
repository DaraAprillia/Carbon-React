import { Outlet } from "react-router-dom";
import NavbarComponent from "./components/NavbarComponent";
import IntensityProvider from "./contexts/IntensityContext";
import RegionProvider from "./contexts/RegionContext";

export default function Template() {
    return (
        <IntensityProvider>
            <RegionProvider>
                <NavbarComponent />
                <Outlet />
            </RegionProvider>
        </IntensityProvider>
    );
}