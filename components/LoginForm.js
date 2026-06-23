"use client"

import { loginActions } from "@/app/(auth)/login/actions";
import { useActionState } from "react"; //hook to handle submit,loading and backend errors

const initialState = {
 error: ""
};

export default function LoginForm({ callbackUrl}) {
  const [ state, formAction, isPending ] = useActionState(loginActions, initialState)     // 1. state: Holds backend response data (like error messages) if login fails.
                                                                                        // 2. formAction: React function that triggers 'loginAction' and passes formData,previousState automatically.
                                                                                    // 3. isPending: True/False loading state to disable the button while checking credentials.
  return (
    <form className="form" action={formAction}>  //when clicked submit run our formAction
      <input type="hidden" name="callbackUrl" value={callbackUrl} /> //sends url info in formData

      { state?.error ? <div className="error-box"> {state.error} </div> : null }

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="student@example.com"
          autoComplete="email"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="student123"
          autoComplete="current-password"
          required
        />
      </div>

      <button  className="form-button" type="submit" disabled={isPending}>
        { isPending ? "Signing in..." : "Sign In"}
      </button>

    </form>
  )                                                                                  
}

