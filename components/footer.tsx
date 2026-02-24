import { Instagram, Youtube, Twitter } from "lucide-react"

const footerLinks = [
  {
    title: "Eventos",
    links: [
      { label: "Proximos", href: "#eventos" },
      { label: "Resultados", href: "#" },
      { label: "Ingressos", href: "#ingressos" },
    ],
  },
  {
    title: "Lutadores",
    links: [
      { label: "Elenco", href: "#lutadores" },
      { label: "Rankings", href: "#" },
      { label: "Hall da Fama", href: "#" },
    ],
  },
  {
    title: "Midia",
    links: [
      { label: "Noticias", href: "#" },
      { label: "Videos", href: "#" },
      { label: "Galeria", href: "#" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-sans font-bold tracking-tighter text-primary uppercase">
                Jungle
              </span>
              <span className="text-2xl font-sans font-bold tracking-tighter text-foreground uppercase">
                FC
              </span>
            </div>
            <p className="font-serif text-sm text-muted-foreground mt-3 leading-relaxed">
              Onde nascem os campeoes. O maior evento de MMA da America Latina.
            </p>
            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://instagram.com/junglefcoficial"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-foreground">
                {column.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-serif text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-serif text-xs text-muted-foreground">
            Jungle FC 2026. Todos os direitos reservados a Relicode.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-serif text-xs text-muted-foreground hover:text-foreground transition-colors">
              Politica de Privacidade
            </a>
            <a href="#" className="font-serif text-xs text-muted-foreground hover:text-foreground transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
