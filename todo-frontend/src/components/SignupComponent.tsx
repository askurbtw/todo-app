import { useState } from "react"

export default function SignupComponent() {
    const [email, setEmail] = useState('')
    const [nickname, setNickname] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async () => {
        
    }

    return(
    <div className="form">
        <form className="login-form">
            <div className = 'form-group'>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" autoComplete="email" value={email} onChange={(event:React.ChangeEvent<HTMLInputElement>)=>{setEmail(event.target.value)}} required/>
            </div>
            <div className = 'form-group'>
                <label htmlFor="nickname">Nickname</label>
                <input type="text" id="nickname" value={nickname} onChange={(event:React.ChangeEvent<HTMLInputElement>)=>{setNickname(event.target.value)}} required/>
            </div>
            <div className = 'form-group'>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" autoComplete="current-password" value={password}  onChange={(event:React.ChangeEvent<HTMLInputElement>)=>{setPassword(event.target.value)}} required/>
            </div>

            <button className = 'button-form' type = "submit" onClick={handleSubmit}>
                Log In
            </button>
        </form></div>
    )
}