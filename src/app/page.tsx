import Link from "next/link";
import { boton, caja } from "@/lib/estilos";

export default function Inicio() {
  return (
    <main className={caja}>
      <h1 className="text-2xl font-bold">Reservá tu turno</h1>
      <Link href="/login" className={boton + " text-center"}>Ingresar</Link>
      <Link href="/registro" className="text-center underline">Crear cuenta</Link>
    </main>
  );
}