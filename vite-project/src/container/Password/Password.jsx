import React, { useState } from 'react';

function Password(props) {
    const [pass, setPass] = useState(true);

    return (
        <div>
            <input type={pass ? "password" : "text"} />

            <button onClick={() => setPass(!pass)}>
                {
                    pass ? <i className="fa-solid fa-eye-slash"></i> :
                        <i className="fa-solid fa-eye"></i>

                }
            </button>
        </div>
    );
}

export default Password;