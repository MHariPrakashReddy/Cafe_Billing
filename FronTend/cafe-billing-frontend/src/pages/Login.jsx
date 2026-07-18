import { useState, useContext } from "react";

import { useNavigate } from "react-router-dom";

import { login } from "../services/authService";

import { AuthContext } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { login: saveLogin } = useContext(AuthContext);

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await login({

                email,

                password

            });

            console.log("Login Response:", response);

            console.log("JWT Token:", response.token);

            saveLogin(response.token);

            console.log(
                "Saved Token:",
                localStorage.getItem("token")
            );

            alert(response.message);

            navigate("/dashboard");

        }

        catch (error) {

            console.log("Login Error:", error);

            if (error.response) {

                console.log("Status:", error.response.status);

                console.log("Data:", error.response.data);

                alert(error.response.data.message || "Login Failed");

            }

            else {

                alert("Network Error");

            }

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-body">

                            <h2 className="text-center mb-4">

                                Cafe Billing Login

                            </h2>

                            <form onSubmit={handleLogin}>

                                <div className="mb-3">

                                    <label>Email</label>

                                    <input

                                        type="email"

                                        className="form-control"

                                        value={email}

                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }

                                        required

                                    />

                                </div>

                                <div className="mb-3">

                                    <label>Password</label>

                                    <input

                                        type="password"

                                        className="form-control"

                                        value={password}

                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }

                                        required

                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >

                                    Login

                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;