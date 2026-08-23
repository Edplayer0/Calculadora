const calcuculate = (state) => {
    const expr = String(state).replace(/÷/g, "/")

    const result = String(eval(expr))

    return result
}

const handleClick = (content, type, state, setState) => {
    switch (type) {
        case "number":
            setState(state + content)
            break
        case "symbol":
            switch (content) {
                case "=":
                    setState(calcuculate(state))
                    break
                case "⌫":
                    setState(state.slice(0, -1))
                    break
                case "C":
                    setState("")
                    break
                default:
                    setState(state + content)
                    break
            }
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
        type = "symbol"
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
