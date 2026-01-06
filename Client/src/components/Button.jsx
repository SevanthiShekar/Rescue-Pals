import "../styling/button.css"

const Button = ({title="", color="", style={}}) => {
    return(<>
        <button style={{"--btn-color": color, ...style}}>
            {title}
        </button>
    </>)
}

export default Button