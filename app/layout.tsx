import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PickupDrawer from "@/components/PickupDrawer";

export const metadata:Metadata={title:"LUMÉ Restaurant | Gjilan",description:"A premium restaurant website demo with reservations, menu and pickup requests."};

export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="sq"><body><AppProvider><Header/><main>{children}</main><Footer/><PickupDrawer/></AppProvider></body></html>}
