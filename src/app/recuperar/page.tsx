"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { input, boton, caja } from "@/lib/estilos";

export default function Recuperar() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/nueva-clave`,
    });
    setMsg(error ? error.message : "Si el email existe, te enviamos un enlace para crear una nueva contraseña.");
  }

  return (
    <form onSubmit={enviar} className={caja}>
      <h1 className="text-2xl font-bold">Recuperar contraseña</h1>
      <input className={input} type="email" placeholder="Tu email" required
        onChange={(e) => setEmail(e.target.value)} />
      <button className={boton}>Enviar enlace</button>
      {msg && <p className="text-sm">{msg}</p>}
    </form>
  );
}