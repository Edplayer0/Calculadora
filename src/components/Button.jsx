const calcuculate = (state) => {
    const expr = String(state).replace(/÷/g, "/")

    const result = String(eval(expr))

    return result
}

const handleClick = (content, type, state, setState) => {
    switch (type) {
        case "equal":
            setState(calcuculate(state))
            break
        case "number":
            setState(state + content)
            break
        case "symbol":
            setState(state + content)
            break
        default:
            break
    }
}

const Button = ({ content, state, setState }) => {

    let type = null

    const defaultStyle = {
        border: "none",
        borderRadius: "8px",
        fontSize: "18px",
        fontWeight: "bold"
    }

    // Equal
    if (content === "=") {
        defaultStyle.backgroundColor = "#ff0"
        type = "equal"
    // Number
    } else if (typeof content === "number") {
        defaultStyle.backgroundColor = "#fff"
        type = "number"
    } else {
    // Symbol
        defaultStyle.backgroundColor = "#222"
        defaultStyle.color = "#ff0"
        type = "symbol"
    }

    return <button onClick={() => handleClick(content, type, state, setState)} style={defaultStyle}>{content}</button>
}

export default Button
