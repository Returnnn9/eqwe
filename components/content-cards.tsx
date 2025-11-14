import Image from "next/image"

const cards = [
  {
    id: 1,
    title: "Arbeitgeber mit Zukunft",
    subtitle: "Jobs & Karriere bei der OLB",
    description:
      "Hier finden Sie aktuelle Jobangebote aus allen Bereichen. Bewerben Sie sich jetzt und werde Teil unseres Teams!",
    image: "/diverse-business-professionals-working-in-modern-o.jpg",
    badge: "Jetzt bewerben",
    link: "Mehr erfahren",
  },
  {
    id: 2,
    title: "Debit Mastercard®: Smarte ec Karte für Ihr Portemonnaie",
    subtitle: "Die Alleskännerin unter den Karten",
    description:
      "Mehr als 50 Mio. Akzeptanzstellen rund um den Globus über Apple Pay und Google Pay bis hin zur sicheren Nutzung für das Online-Shopping - ein Gewinn für jedes Portemonnaie.",
    image: "/woman-holding-debit-mastercard-payment-card.jpg",
    link: "Mehr erfahren",
  },
  {
    id: 3,
    title: "Mehr als Überweisungen",
    subtitle: "Das kann unser Onlinebanking",
    description:
      "Einfache Nutzung, übersichtliches Design und praktische Services: Überzeigen Sie sich von den vielen Vorteilen, die Ihnen unser Banking zu bieten hat.",
    image: "/woman.jpg",
    link: "Zum Video",
  },
]

export default function ContentCards() {
  return (
    <div className="bg-background py-8 md:py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 md:mb-8 text-center">Aktuelle Meldungen</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition flex flex-col"
            >
              <div className="relative h-40 md:h-48 bg-muted flex-shrink-0">
                <Image src={card.image || "/placeholder.svg"} alt={card.title} fill className="object-cover" />
                {card.badge && (
                  <div className="absolute top-3 left-3 md:top-4 md:left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {card.badge}
                  </div>
                )}
              </div>
              <div className="p-4 md:p-6 flex flex-col flex-1">
                <p className="text-xs font-semibold text-primary uppercase mb-2">{card.subtitle}</p>
                <h3 className="text-base md:text-lg font-bold text-foreground mb-3">{card.title}</h3>
                <p className="text-sm text-foreground/80 mb-4 flex-1">{card.description}</p>
                <a
                  href="#"
                  className="text-primary font-semibold hover:underline text-sm inline-flex items-center gap-1"
                >
                  {card.link} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
