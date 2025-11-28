import "./Button.css"
interface ButtonProps {
    text: string;
    img: string;
}

function Button ({text,img}: ButtonProps) {    
    return <button  className="btn">
      <img src={img} alt="" />
      {text}
    </button>
    }

    export default Button;