import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "./store/userSlice";

function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = function (e) {
        e.preventDefault();
        const user = { email: email, password: password };
        dispatch(login(user));
        navigate("/dashboard");
    };

    return React.createElement(
        "form",
        { onSubmit: handleSubmit, className: "login-form" },
        React.createElement("input", {
            type: "email",
            placeholder: "Email",
            value: email,
            onChange: (e) => setEmail(e.target.value),
            required: true,
        }),
        React.createElement("input", {
            type: "password",
            placeholder: "Password",
            value: password,
            onChange: (e) => setPassword(e.target.value),
            required: true,
        }),
        React.createElement(
            "button",
            { type: "submit" },
            "Login"
        )
    );
}

export default LoginForm;
