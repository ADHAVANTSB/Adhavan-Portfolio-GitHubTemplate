import { Poppins } from "next/font/google";
import "react-circular-progressbar/dist/styles.css";
import "react-toastify/dist/ReactToastify.css";
import "@theme-toggles/react/css/Lightbulb.css";
import "../styles/globals.css";
import { ThemeProvider } from "@/context/ThemeProvider";
import QuotaProvider from "@/context/QuotaProvider";
import { ChatProvider } from "@/context/ChatProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import { FullScreenSpinnerProvider } from "@/context/FullScreenSpinnerContext";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import ChatWidgetWrapper from "@/components/ChatWidget/ChatWidgetWrapper";
import { ToastContainer } from "react-toastify";
import { getCurrentLanguageServer } from "@/utils/getCurrentLanguageServer";
import { getDefaultMetadata } from "@/config/metadata";
import { Analytics } from "@vercel/analytics/next";
import GreetingPopup from "@/components/GreetingPopup/GreetingPopup";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const themeScript = `
  (function () {
    try {
      var stored = localStorage.getItem("theme");
      var dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
      var root = document.documentElement;
      root.classList.toggle("dark", dark);
      root.style.colorScheme = dark ? "dark" : "light";
    } catch (error) {}
  })();
`;

// Set default metadata for all pages
export async function generateMetadata() {
  const lang = await getCurrentLanguageServer();
  return getDefaultMetadata(lang);
}

// Lazy load the greeting popup (disabled for SSR)
// const GreetingPopup = dynamic(
//   () => import("@/components/GreetingPopup/GreetingPopup"),
//   {
//     ssr: false,
//   }
// );

export default async function RootLayout({ children }) {
  const lang = await getCurrentLanguageServer(); // "en" | "it"
  return (
    <html
      lang={lang === "it" ? "it" : "en"}
      translate={["en", "it"].includes(lang) ? "no" : undefined}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <style>{`html{background:#fff}html.dark{background:#0d1117}`}</style>
      </head>
      <body className={poppins.variable}>
        <ThemeProvider>
          <LanguageProvider initialLanguage={lang}>
            <FullScreenSpinnerProvider>
              <ToastContainer />
              <QuotaProvider>
                <ChatProvider>
                  <GreetingPopup />
                  {/* <ChatWidget lang={lang} /> */}
                  <ChatWidgetWrapper lang={lang} />
                  <Navbar lang={lang} />
                  {children}
                  <Footer />
                </ChatProvider>
              </QuotaProvider>
            </FullScreenSpinnerProvider>
          </LanguageProvider>
        </ThemeProvider>
        {process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "true" && <Analytics />}
      </body>
    </html>
  );
}
