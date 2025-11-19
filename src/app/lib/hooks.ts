// hooks/useInactivityLogout.js
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function useInactivityLogout() {
  const router = useRouter();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const timeout = 5 * 60 * 1000; // 5 minutos en milisegundos

    const resetTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        // Cuando el tiempo se agote, redirigimos al usuario a la página "close"
        document.cookie =
          "access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
        router.push("/close"); // Redirige a la página de cierre
      }, timeout);
    };

    // Eventos que reinician el temporizador de inactividad
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);
    window.addEventListener("click", resetTimer);

    // Inicializamos el temporizador
    resetTimer();

    // Limpiar los event listeners cuando el componente se desmonte
    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      window.removeEventListener("click", resetTimer);
    };
  }, [router]);
}
