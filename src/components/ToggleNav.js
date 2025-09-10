import Switch from "react-switch";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function ToggleNav() {
    const navigate = useNavigate();
    const location = useLocation();

    // true = Downloads, false = Upload
    const [checked, setChecked] = useState(location.pathname === "/downloads");

    // sync with URL
    useEffect(() => {
        setChecked(location.pathname === "/downloads");
    }, [location.pathname]);

    const handleChange = (nextChecked) => {
        setChecked(nextChecked);
        if (nextChecked) {
            navigate("/downloads");
        } else {
            navigate("/");
        }
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", margin: "20px", width: "100%" }}>
            <Switch
                onChange={handleChange}
                checked={checked}
                uncheckedIcon={
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "100%",
                            paddingRight: 25,
                            fontWeight: "bold",
                            fontSize: 14,
                        }}
                    >
                        Uploads
                    </div>
                }
                checkedIcon={
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "100%",
                            paddingLeft: 30,
                            fontWeight: "bold",
                            color: "#eee",
                            fontSize: 14,
                        }}
                    >
                        Downloads
                    </div>
                }
                height={50}
                width={150}
                handleDiameter={30}
                onColor="#007eff"
                offColor="#ddd"
            />

        </div>
    );
}
export default ToggleNav;
