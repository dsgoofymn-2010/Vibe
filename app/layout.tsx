import type {Metadata} from "next";
import type {ReactNode} from "react";
import "./globals.css";
import "./lounge.css";
import GlassOptics from "../components/GlassOptics";

export const metadata: Metadata = {
  title: "The Vibe Restobar, Chennai | A Menefides Concept",
  description: "An independent website concept for The Vibe Restobar in T. Nagar, Chennai, by Menefides.",
  robots: {index:false,follow:false}
};
export default function Layout({children}:{children:ReactNode}) {
  return <html lang="en-IN"><body><GlassOptics /><style>{':root{--liquid-lens:url(#liquid-lens)}'}</style>{children}</body></html>;
}
