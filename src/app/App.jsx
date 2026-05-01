import HomePage from "./page.jsx";
import { AboutPage } from "./about-page.jsx";
import { ContactPage } from "./contact-page.jsx";
import { FeaturesPage } from "./features-page.jsx";
import { HelpPage } from "./help-page.jsx";
import { HowItWorksPage } from "./how-it-works-page.jsx";
import { PrivacyPage } from "./privacy-page.jsx";

export function App() {
  const pathname = window.location.pathname.replace(/\/$/, "") || "/";

  if (pathname === "/sobre-nos") {
    return <AboutPage />;
  }

  if (pathname === "/como-funciona") {
    return <HowItWorksPage />;
  }

  if (pathname === "/recursos") {
    return <FeaturesPage />;
  }

  if (pathname === "/central-de-ajuda") {
    return <HelpPage />;
  }

  if (pathname === "/contato") {
    return <ContactPage />;
  }

  if (pathname === "/seguranca-e-privacidade") {
    return <PrivacyPage />;
  }

  return <HomePage />;
}
