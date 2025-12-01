"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

function registerPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Password didn't match");
      return;
    }


    try {
      // react0 query
      // loading, error , debounce
    const res = await fetch("/api/auth/register",{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify({
        email,
        password,
      })

    })
     const data = await res.json();

     if(!res.ok){
      throw new Error(data.error || "registration Failed")
     }

     console.log(data);
     router.push('/login')
     

    } catch (error) {
      console.error(error);
      
    }
  };

  return <div>
    <h1>Register</h1>
    <form onSubmit={handleSubmit}>
      <input type="email" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)}  />
      <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}  />
      <input type="password" placeholder="Password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}  />
      <button type="submit">Register</button>
    </form>
    <div>
      <p>already have an account? <a href="./login">login</a></p>
    </div>
  </div>;
}

export default registerPage;
