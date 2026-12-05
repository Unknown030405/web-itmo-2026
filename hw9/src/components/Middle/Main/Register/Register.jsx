import React, {useRef, useState} from 'react';

const Register = ({users, createUser, setPage}) => {
    const loginInputRef = useRef(null)
    const nameInputRef = useRef(null)
    const [error, setError] = useState(null)

    const handleSubmit = (event) => {
        event.preventDefault()

        const login = loginInputRef.current.value
        const name = nameInputRef.current.value.trim()

        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('Login must contain 3 to 16 lowercase Latin letters')
            return
        }
        if (users.some((user) => user.login === login)) {
            setError('This login is already taken')
            return
        }
        if (name.length < 1 || name.length > 32) {
            setError('Name must contain 1 to 32 characters')
            return
        }

        createUser({login, name})
        setPage('enter')
    }

    return (
        <div className="register form-box">
            <div className="header">Register</div>
            <div className="body">
                <form onSubmit={handleSubmit}>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="register-login">Login</label>
                        </div>
                        <div className="value">
                            <input
                                autoFocus
                                id="register-login"
                                name="login"
                                ref={loginInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="register-name">Name</label>
                        </div>
                        <div className="value">
                            <input
                                id="register-name"
                                name="name"
                                ref={nameInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    {error && <div className="error" role="alert">{error}</div>}
                    <div className="button-field">
                        <input type="submit" value="Register"/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
