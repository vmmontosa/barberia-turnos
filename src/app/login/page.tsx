"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { input, boton, caja } from "@/lib/estilos";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [msg, setMsg] = useState("");

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const { error } = await supabase.auth.signInWithPassword({ email, password: clave });
    if (error) setMsg("Email o contraseña incorrectos");
    else router.push("/cuenta");
  }

  return (
    <form onSubmit={enviar} className={caja}>
      <h1 className="text-2xl font-bold">Ingresar</h1>
      <input className={input} type="email" placeholder="Email" required
        onChange={(e) => setEmail(e.target.value)} />
      <input className={input} type="password" placeholder="Contraseña" required
        onChange={(e) => setClave(e.target.value)} />
      <button className={boton}>Ingresar</button>
      {msg && <p className="text-sm text-red-600">{msg}</p>}
      <Link href="/recuperar" className="text-center underline">Olvidé mi contraseña</Link>
      <Link href="/registro" className="text-center underline">Crear cuenta</Link>
    </form>
  );
}