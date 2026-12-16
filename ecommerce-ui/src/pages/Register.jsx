import axios from "axios";
import { useState } from "react";

function Register() {
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);
    
    function registerUser(event) {

    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const user = {
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        phone: formData.get("phone"),
        dob: formData.get("dob"),
        email: formData.get("email"),
        password: formData.get("password")
    };

    setMessage("");
   
    axios.post("http://localhost:8080/api/register", user)
         .then(async response => {

            setMessage(response.data.message);
            setSuccess(true);
        })
        .catch(error => {
            console.error(error);
            setSuccess(false);
            setMessage("Something went wrong!");
        });
}


    
    return (
        <main>
            <h2>User Registration</h2>

            <p>Create your account to start shopping.</p>

            <p style={{ color: success ? "green" : "red" }}>{message}</p>
            <form onSubmit={registerUser}>

                <fieldset>
                    <legend>Account Information</legend>

                   

                    <p>
                        <label>Email: </label>
                        <input type="email" name="email" required />
                    </p>

                    <p>
                        <label>Password: </label>
                        <input type="password" name="password" required />
                    </p>

                    <p>
                        <label>Confirm Password: </label>
                        <input type="password" name="confirmPassword" required />
                    </p>

                </fieldset>

                <fieldset>
                    <legend>Profile Information</legend>

                    <p>
                        <label>First Name: </label>
                        <input type="text" name="firstName" required />
                    </p>

                    <p>
                        <label>Last Name: </label>
                        <input type="text" name="lastName" />
                    </p>

                    <p>
                        <label>Mobile Number: </label>
                        <input type="tel" name="phone" required />
                    </p>

                    <p>
                        <label>Date of Birth: </label>
                        <input type="date" name="dob" />
                    </p>


                  
                </fieldset>

                <p>
                    <button type="submit">Register</button>
                    <button type="reset">Reset</button>
                </p>

            </form>

            <p>
                Already have an account? <a href="#">Login</a>
            </p>

        </main>
    );
}

export default Register;