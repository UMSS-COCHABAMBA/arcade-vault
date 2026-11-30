import type { Metadata } from "next";
import { Courier_Prime, JetBrains_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";

// Mismas fuentes y pesos que carga el prototipo (references/templates/Arcade Vault.html).
// globals.css las consume vía --pixel y --mono.
// `fallback` fija la pila exacta del prototipo (styles.css). Sin él, next/font mete una
// "X Fallback" (Arial con size-adjust) y los glifos que la fuente no tiene (≡, ▾…) salen
// agrandados. adjustFontFallback: false no la quita con Turbopack; `fallback` sí.
const pressStart2P = Press_Start_2P({
  variable: "--font-press-start-2p",
  weight: "400",
  subsets: ["latin"],
  fallback: ["system-ui", "monospace"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  fallback: ["Courier Prime", "Courier New", "monospace"],
});

// Solo es respaldo de JetBrains Mono: se declara, pero no se precarga.
const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  weight: ["400", "700"],
  subsets: ["latin"],
  preload: false,
  fallback: ["Courier New", "monospace"],
});

export const metadata: Metadata = {
  title: "Arcade Vault · Portal Retro",
  description: "Juega clásicos arcade en tu navegador y compite por el récord.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${pressStart2P.variable} ${jetbrainsMono.variable} ${courierPrime.variable}`}
    >
      <body>
        {/* Fondo fijo: rejilla en perspectiva + scanlines + viñeta, y ruido encima */}
        <div className="av-bg" aria-hidden="true" />
        <div className="av-noise" aria-hidden="true" />
        <div className="av-app">{children}</div>
      </body>
    </html>
  );
}
