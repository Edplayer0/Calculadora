const Button = ({ content }) => {
    const defaultStyle = {
        border: "none",
        borderRadius: "8px",
        fontSize: "18px",
        fontWeight: "bold"
    }

    if (content === "=") {
        defaultStyle.backgroundColor = "#ff0"
    } else if (typeof content === "number") {
        defaultStyle.backgroundColor = "#fff"
    } else {
        defaultStyle.backgroundColor = "#222"
        defaultStyle.color = "#ff0"
    }

    return <button style={defaultStyle}>{content}</button>
}

export default Button;