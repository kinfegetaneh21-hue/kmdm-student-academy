import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function KMDAcademy() {
  const [page,setPage]=useState("home");

  const subjects=[
    "Mathematics for Freshman",
    "Physics",
    "Chemistry",
    "Biology",
    "Communicative English",
    "Civics and Ethical Education",
    "Logic and Critical Thinking",
    "Computer Fundamentals"
  ];

  const youtube="https://www.youtube.com/embed/dQw4w9WgXcQ";

  const Login=()=> (
    <div className="max-w-md mx-auto mt-10">
      <Card className="rounded-2xl shadow-xl">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-2xl font-bold text-center">Login</h2>
          <input placeholder="Email" className="w-full border p-2 rounded"/>
          <input placeholder="Password" type="password" className="w-full border p-2 rounded"/>
          <Button className="w-full">Login</Button>
          <p className="text-center text-sm">No account? <span className="text-blue-600 cursor-pointer" onClick={()=>setPage('signup')}>Sign up</span></p>
        </CardContent>
      </Card>
    </div>
  );

  const Signup=()=> (
    <div className="max-w-md mx-auto mt-10">
      <Card className="rounded-2xl shadow-xl">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-2xl font-bold text-center">Sign Up</h2>
          <input placeholder="Full Name" className="w-full border p-2 rounded"/>
          <input placeholder="Email" className="w-full border p-2 rounded"/>
          <input placeholder="Password" type="password" className="w-full border p-2 rounded"/>
          <Button className="w-full">Create Account</Button>
          <p className="text-center text-sm">Have an account? <span className="text-blue-600 cursor-pointer" onClick={()=>setPage('login')}>Login</span></p>
        </CardContent>
      </Card>
    </div>
  );

  const Home=()=> (
    <div className="p-6 space-y-10">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-bold">KMD Student Academy</h1>
        <p className="text-gray-600">Educational videos and freshman courses for Ethiopian university students</p>
        <div className="flex justify-center gap-4">
          <Button onClick={()=>setPage('login')}>Login</Button>
          <Button onClick={()=>setPage('signup')}>Sign Up</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="rounded-2xl shadow">
          <CardContent className="p-4">
            <h2 className="text-xl font-semibold mb-3">Featured YouTube Lesson</h2>
            <iframe className="w-full h-64 rounded" src={youtube} title="youtube" allowFullScreen></iframe>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-4">
            <h2 className="text-xl font-semibold mb-3">Freshman Subjects</h2>
            <ul className="space-y-2">
              {subjects.map((s,i)=>(
                <li key={i} className="border rounded p-2">{s}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  if(page==='login') return <Login/>;
  if(page==='signup') return <Signup/>;

  return <Home/>;
}
