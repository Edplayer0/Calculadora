const Screen = ({ state }) => {
    const screenStyle = {
        backgroundColor: "#ddd",
        borderRadius: "8px",
        display: "flex",
        flexDirection: "column",
        alignItems: "end",
        justifyContent: "center",
        overflow: "hidden"
    }

    const dataStyle = {
        margin: "0",
        fontSize: "32px",
        marginRight: "10px"
    }

    return (
        <div style={screenStyle}>
            <p style={dataStyle}>{state}</p>
        </div>
    )
}

export default Screen;
