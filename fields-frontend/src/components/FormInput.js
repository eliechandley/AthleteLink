import React,{useState} from "react";
import "./FormInput.css";


const FormInput = (props) => {
    
    const [focused, setFocused] = useState(false)

    const handleFocus = (e) => {
        setFocused(true)
    };

    return (
        <div className="form-input">
            <label>{props.label}</label>
            <input placeholder={props.placeholder}
                name={props.name}
                onChange={props.onChange}
                type={props.type}
                required
                pattern={props.pattern}
                onBlur={handleFocus}
                focused={focused.toString()}
                value={props.value}
            />
            <span>{props.errorMessage}</span>
        </div>
    )
};

export default FormInput