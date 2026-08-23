import { useState } from "react"

import Screen from "./Screen"
import Controls from "./Controls"

const Body = () => {

    const [state, setState] = useState("0")

    const wrapperStyle = {
        minHeight: "100dvh",
        boxSizing: "boder-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
    }

    const defaultStyle = {
        backgroundColor: "#48e",
        padding: "20px",
        width: "clamp(300px, 50%, 400px)",
        boxSizing: "border-box",
        marginTop: "50px",
        height: "400px",
        borderRadius: "8px",
        boxShadow: "0 0 15px 0 #0008",
        display: "grid",
        gridTemplateRows: "70px 1fr",
        gap: "20px"
    }

    return(
        <div style={wrapperStyle}>
            <div style={defaultStyle}>
                <Screen 
                    state={state}
	        />
                <Controls
	            state={state}
	            setState={setState}
	        />
            </div>
        </div>
    )
}

export default Body;
