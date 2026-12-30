import Link from "next/link";
import Container from "@/app/components/Container";
import Footer from "@/app/components/Footer";

/* This layout.tsx is a Navbar for all case study */

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Case study pages: light grey page, white cards */}
      <div className="bg-page">
        <nav className="border-b border-gray-200">
          <Container>
            <div className="flex items-center justify-between h-18">
              <span className="text-small font-medium text-gray-900 tracking-tight">
                Declan Kikyanto
              </span>
              <Link
                href="/"
                className="text-small text-gray-400 hover:text-gray-900 transition-colors"
              >
                Back
              </Link>
            </div>
          </Container>
        </nav>

        <main>{children}</main>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}
