"use client"
import { useState } from "react"

export default function ProtectedApiTester() {
   const [ data, setData ] = useState(null);
   const [loading, setLoading ] = useState(false);

   async function LoadProtectedData() {
     setLoading(true);
     const response = await fetch("/api/user");
     const json = await response.json();
     setData({status: response.status, body: json});
     setLoading(false);
   } 

  return (
    <div className="api-box">
      <p className="small-text">
        This button calls <strong>/api/user</strong>. The route returns user data only
        when a session exists.
      </p>

      <button className="button secondary" onClick={LoadProtectedData}>
        { loading ? "Loading..." : "call Protected API"}
      </button>

     {data ? <pre>{JSON.stringify(data, null, 2)}</pre> : null}

    </div>
  )
}

