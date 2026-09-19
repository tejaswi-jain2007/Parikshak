import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

import { AuthRoleProvider } from "@/context/AuthRoleContext";
import LoginRoleModal from "@/components/modals/LoginRoleModal";

export const metadata: Metadata = {
  title: "Parikshak — AI-First Examination Evaluation & Board Governance Engine",
  description:
    "AI-driven examination evaluation, multi-subject board moderation, and cryptographically verified student result portal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Tailwind CSS CDN with forms & container queries for 100% accurate rendering */}
        <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
        {/* Plus Jakarta Sans font */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        {/* Exact Tailwind configuration matching code.html */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              tailwind.config = {
                theme: {
                  extend: {
                    fontFamily: {
                      sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
                    },
                    colors: {
                      brandPurple: '#BD64E8',
                      brandBlue: '#2EA9FF',
                      brandPink: '#F85BB5',
                      brandDeepIndigo: '#4F17E6',
                      brandYellow: '#FCD34D',
                      brandGray: '#C4CED7',
                    },
                    boxShadow: {
                      'soft-card': '0 8px 30px rgba(0, 0, 0, 0.04)',
                      'hover-card': '0 20px 40px rgba(0, 0, 0, 0.08)',
                      'squircle-glow': '0 12px 28px -6px rgba(0,0,0,0.15)',
                    },
                    borderRadius: {
                      'squircle': '28px',
                    }
                  }
                }
              };
            `,
          }}
        />
      </head>
      <body className="desk-mat min-h-screen text-slate-900 font-sans antialiased selection:bg-amber-300 selection:text-slate-900 relative overflow-x-hidden">
        <AuthRoleProvider>
          {children}
          <LoginRoleModal />
        </AuthRoleProvider>
      </body>
    </html>
  );
}
