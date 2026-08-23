import Button from "./Button"

const Controls = ({ state, setState }) => {

    const stateDict = {
        state,
	setState
    }

    const defaultStyle = {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows: "repeat(5, 1fr)",
        gap: "10px"
    }

    return (
        <div style={defaultStyle}>
            <Button content="AC" {...stateDict}/>
            <Button content="⌫" {...stateDict}/>
            <Button content="%" {...stateDict}/>
            <Button content="÷" {...stateDict}/>
            <Button content={7} {...stateDict}/>
            <Button content={8} {...stateDict}/>
            <Button content={9} {...stateDict}/>
            <Button content="×" {...stateDict}/>
            <Button content={4} {...stateDict}/>
            <Button content={5} {...stateDict}/>
            <Button content={6} {...stateDict}/>
            <Button content="−" {...stateDict}/>
            <Button content={1} {...stateDict}/>
            <Button content={2} {...stateDict}/>
            <Button content={3} {...stateDict}/>
            <Button content="+" {...stateDict}/>
            <Button content="" {...stateDict}/>
            <Button content={0} {...stateDict}/>                 <Button content="." {...stateDict}/>
            <Button content="=" {...stateDict}/>
        </div>
    )
}

export default Controls;
