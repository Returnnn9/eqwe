import { AlertCircle } from "lucide-react"

export default function SecurityWarning() {
  return (
    <div className="bg-secondary/50 py-8 px-4 md:py-12">
      <div className="max-w-2xl mx-auto bg-secondary border border-primary/20 rounded-2xl p-6 md:p-8">
        <div className="flex gap-4">
          <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
          <div className="space-y-4">
            <h3 className="text-lg md:text-xl font-bold text-foreground">Hinweis:</h3>
            <p className="text-sm md:text-base text-foreground leading-relaxed">
              Bitte bleiben Sie stets wachsam, wenn Sie <span className="font-semibold">Anrufe</span> von Personen
              erhalten, die sich als Ihre Hausbank oder einem anderen Dienstleister ausgeben und nach kontobezogenen
              Daten fragen oder Sie auffordern, Geld auf ein vermeintlich sicheres Konto zu überweisen.
            </p>
            <p className="text-sm md:text-base text-foreground font-semibold">Bleiben Sie ebenfalls vorsichtig,</p>
            <ul className="text-sm md:text-base text-foreground space-y-2">
              <li>
                <span className="font-semibold">- bei E-Mails</span>, in denen Sie aufgefordert werden, Ihre
                Telefonnummer zu bestätigen, Ihre Zugangsdaten oder Kontoinformationen preiszugeben oder einem Link zu
                folgen, um sich mit Ihren Zugangsdaten anzumelden.
              </li>
              <li>
                <span className="font-semibold">- wenn angebliche Mitarbeiter Ihrer Hausbank</span> oder einem anderen
                Servicedienstleister Sie unaufgefordert kontaktieren und Sie bitten, sich im{" "}
                <span className="font-semibold">Onlinebanking</span> anzumelden oder sich auf den Computer schalten zu
                lassen.
              </li>
            </ul>
            <a href="#" className="inline-block text-primary font-semibold hover:underline mt-3">
              Zu den aktuellen Sicherheitshinweisen →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
