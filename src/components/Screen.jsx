const Screen = ({ state }) => {
    const defaultStyle = {
        backgroundColor: "#ddd",
        borderRadius: "8px"
    }

    return <div style={defaultStyle}>{state}</div>
}

export default Screen;
