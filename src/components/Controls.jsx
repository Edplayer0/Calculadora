import Button from "./Button"

const Controls = () => {

    const defaultStyle = {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows: "repeat(5, 1fr)",
        gap: "10px"
    }

    return (
        <div style={defaultStyle}>
            <Button content="AC"/>
            <Button content="⌫"/>
            <Button content="%"/>
            <Button content="÷"/>
            <Button content={7}/>
            <Button content={8}/>
            <Button content={9}/>
            <Button content="×"/>
            <Button content={4}/>
            <Button content={5}/>
            <Button content={6}/>
            <Button content="−"/>
            <Button content={1}/>
            <Button content={2}/>
            <Button content={3}/>
            <Button content="+"/>
            <Button content=""/>
            <Button content={0}/>
            <Button content=","/>
            <Button content="="/>
        </div>
    )
}

export default Controls;