import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import BookingCalendar from "@/components/Forms/BookingCalendar";
import heroImage from "@/assets/hero-studio-new.jpg";
import piotrPhoto from "@/assets/piotr-photo.jpg";
import studioEquipment from "@/assets/studio-equipment.jpg";
import { NL } from "@/i18n/paths";
import { Hero, Section, Cards } from "./ui";
import { homeHighlights } from "@/data/prijzenNl";

const services = [
  { title: "Rap en zang opnemen", text: "Ik neem je rap of zang op met een AKG C314-condensatormicrofoon, via een Universal Audio Apollo. We luisteren terug op KRK-monitoren met een dbx-equalizer. Je neemt multitrack op, zodat we in de mix alles kunnen bijschaven. Tijdens de sessie help ik je om je beste take eruit te halen, of je nu voor het eerst in een studio staat of al jaren muziek maakt." },
  { title: "Podcasts en interviews", text: "Iedere spreker een eigen microfoon, een rustige akoestiek en daarna de nabewerking: monteren, stemmen gelijktrekken, ruis eruit en masteren. Een intro of outro opnemen kan ook. Ik help je desgewenst om je aflevering op de bekende platforms te zetten." },
  { title: "Voice-overs en luisterboeken", text: "Voor voice-overs, luisterboeken en radiospots neem je op in een akoestisch behandelde ruimte: geen galm, geen ruis. Ik begeleid de sessie, monteer, haal versprekingen eruit en master volgens de normen van de streamingplatforms. De bestanden krijg je als WAV (24 bit/48 kHz), of in een ander formaat als je dat nodig hebt." },
  { title: "Mixen en masteren", text: "Ik mix en master op KRK-studiomonitoren: balans, EQ, compressie, ruimte en een master die past bij de luidheidsnormen van Spotify, Apple Music en YouTube. Je kunt tussendoor meeluisteren. Ik mix en master alleen nummers die we samen in de studio hebben opgenomen." },
];

const NlHome = () => (
  <div className="min-h-screen">
    <Hero title="PhietRec" sub="Opnamestudio Venlo" lead="Rap, zang, podcasts en voice-overs opnemen in Venlo. Mixen en masteren doe ik er meteen bij, zodat je nummer klaar is voor Spotify." image={heroImage}>
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
        <Button asChild className="cta-primary"><a href="#rezerwacja">Boek een sessie</a></Button>
        <Button asChild variant="outline" className="cta-outline"><Link to="/nl/prijzen">Bekijk prijzen</Link></Button>
      </div>
      <p className="text-sm text-white mb-4">{NL.hours}</p>
      <Link to="/nl/prijzen" className="inline-block bg-primary text-primary-foreground rounded-lg px-5 py-3 font-semibold">
        Voor het eerst hier? 2 uur studio voor € 80.
      </Link>
    </Hero>

    <section id="rezerwacja" className="section-padding bg-secondary scroll-mt-16">
      <div className="max-w-xl mx-auto">
        <h2 className="heading-md text-white text-center mb-8">Boek een sessie</h2>
        <BookingCalendar />
      </div>
    </section>

    {/* Popular prices — data from src/data/prijzenNl.ts */}
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {homeHighlights.map((c) => (
              <div key={c.title} className={`service-card flex flex-col ${c.popular ? "border-primary border-2" : ""}`}>
                {c.popular && <Badge className="self-start mb-2 bg-primary text-primary-foreground">Populairst</Badge>}
                <h3 className="text-lg font-semibold text-foreground">{c.title}</h3>
                <div className="text-2xl font-bold text-primary my-3 num break-words">{c.price}</div>
                <ul className="flex-1 mb-4 space-y-1 text-sm text-muted-foreground list-disc pl-5">
                  {c.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
                <Button asChild variant={c.popular ? "default" : "outline"} className={`${c.popular ? "cta-primary" : "cta-outline"} w-full`}>
                  <Link to={c.to}>Kies dit pakket</Link>
                </Button>
              </div>
            ))}
        </div>
        <div className="text-center mt-6">
          <Link to="/nl/prijzen" className="text-primary font-semibold underline">Volledig aanbod en prijzen</Link>
        </div>
      </div>
    </section>

    <Section title="DIENSTEN //" intro="Van de eerste take tot een nummer dat je kunt uitbrengen.">
      <Cards cols={2} items={services} />
      <div className="text-center mt-8">
        <Link to="/nl/prijzen" className="text-primary font-semibold underline">Volledig aanbod en prijzen</Link>
      </div>
    </Section>

    <Section dark title="Een opnamestudio in Venlo waar je de tijd krijgt" intro="// WAAROM PHIETREC">
      <Cards items={[
        { title: "Ervaring", text: "Ik werk met artiesten van elk niveau, van eerste sessie tot album." },
        { title: "Goede apparatuur", text: "AKG C314, Universal Audio Apollo, KRK-monitoren en een dbx-equalizer." },
        { title: "Alles onder één dak", text: "Opname, mix, master en desgewenst je hoes." },
      ]} />
      <p className="text-center text-white font-semibold mt-8">PhietRec is een muziekstudio in Venlo, in Noord-Limburg. Doordeweeks kun je ’s avonds terecht, in het weekend de hele dag.</p>
      <div className="text-center mt-4"><Link to="/nl/over-mij" className="text-primary font-semibold underline">Lees het verhaal van de studio</Link></div>
    </Section>

    <Section title="// MAAK KENNIS MET PIOTR">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <img src={piotrPhoto} alt="Piotr Szymczak, geluidstechnicus bij opnamestudio PhietRec in Venlo" className="rounded-lg w-full max-w-md mx-auto object-cover" loading="lazy" />
        <div>
          <p className="text-lead mb-4">Hoi, ik ben Piotr, oprichter en geluidstechnicus van PhietRec. Ik begeleid je van de eerste take tot de master.</p>
          <p className="font-semibold mb-4">Sessies zijn in het Engels of Pools.</p>
          <Link to="/nl/over-mij" className="text-primary font-semibold underline">Lees mijn verhaal</Link>
        </div>
      </div>
    </Section>

    <Section dark title="// GEEF MUZIEK CADEAU" intro="Zoek je een cadeau voor iemand die zelf een nummer wil opnemen? Een cadeaubon voor de opnamestudio past bij een verjaardag, Sinterklaas of kerst.">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center text-white font-semibold mb-8">
        <li>Kies een bedrag van € 50 tot € 1000</li><li>12 maanden geldig</li><li>Direct per e-mail</li><li>Met een persoonlijke boodschap</li>
      </ul>
      <div className="text-center"><Button asChild className="cta-primary"><Link to="/nl/cadeaubon">Koop een cadeaubon</Link></Button></div>
    </Section>

    <Section>
      <h3 className="heading-md text-center mb-4">Breng je muziek uit op cd</h3>
      <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">Naast de opname en de master regel je bij mij ook een fysieke release: cd’s branden of persen, digipacks, hoesjes, boekjes, vinylhoezen en usb-sticks.</p>
      <Cards cols={4} items={[
        { title: "Cd’s", text: "Gebrand of geperst, full colour bedrukt." },
        { title: "Digipacks en unipacks", text: "Kartonnen verpakking voor 1–3 cd’s, met boekje." },
        { title: "Vinyl en hoezen", text: "Hoezen in 7\", 10\" en 12\" en labels." },
        { title: "Usb-stick", text: "Je album op usb, in een penpack of etui." },
      ]} />
      <div className="text-center mt-8"><Button asChild className="cta-primary"><Link to="/nl/cd-productie">Bekijk cd-productie</Link></Button></div>
    </Section>

    <Section dark title="// APPARATUUR">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <img src={studioEquipment} alt="Studioapparatuur bij PhietRec" className="rounded-lg w-full object-cover" loading="lazy" />
        <div>
          <p className="text-lead text-white mb-6">Universal Audio Apollo, AKG C314-microfoons, KRK-monitoren en een dbx-equalizer. Gekozen om je opname zo goed mogelijk te laten klinken.</p>
          <Button asChild variant="outline" className="cta-outline"><Link to="/nl/studio">Bekijk alle apparatuur</Link></Button>
        </div>
      </div>
    </Section>

    <Section id="contact" title="Vragen? Vul het formulier in, bel of app" intro="// CONTACT">
      <div className="max-w-xl mx-auto">
        <dl className="space-y-4">
          <div><dt className="font-semibold">Adres studio</dt><dd className="text-muted-foreground">Laurens Janszoon Costerstraat 16, 5916 PS Venlo</dd></div>
          <div><dt className="font-semibold">Telefoon</dt><dd><a href="tel:+31658935803" className="text-primary">06 5893 5803</a></dd></div>
          <div><dt className="font-semibold">WhatsApp</dt><dd><a href={NL.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-primary">06 1762 2791</a></dd></div>
          <div><dt className="font-semibold">E-mail</dt><dd><a href="mailto:info@phietrec.nl" className="text-primary">info@phietrec.nl</a></dd></div>
          <div><dt className="font-semibold">Openingstijden</dt><dd className="text-muted-foreground">{NL.hours}</dd></div>
        </dl>
      </div>
    </Section>

  </div>
);

export default NlHome;


