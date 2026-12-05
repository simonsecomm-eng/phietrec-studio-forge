import { Hero, Section, Cards, Cta } from "./ui";
import { NL } from "@/i18n/paths";

const NlStudio = () => (
  <div className="min-h-screen">
    <Hero title="Studio en apparatuur" lead="Hier ontstaan je opnames. Alles in de studio, van microfoons tot akoestiek, is gekozen om je stem zo goed mogelijk te laten klinken." />
    <Section dark title="Akoestiek van de ruimte">
      <Cards cols={4} items={[
        { title: "Akoestische panelen", text: "Absorberen reflecties en halen de galm uit de ruimte." },
        { title: "Basstraps", text: "Temmen de lage tonen in de hoeken." },
        { title: "Akoestisch schuim", text: "Extra demping." },
        { title: "Diffusors", text: "Verspreiden het geluid gelijkmatig, voor een natuurlijke klank." },
      ]} />
    </Section>
    <Section title="Apparatuur">
      <Cards cols={4} items={[
        { title: "Microfoons en preamp", extra: <ul className="text-sm text-muted-foreground space-y-1"><li>AKG C314 condensatormicrofoon</li><li>Reflection filter SE</li><li>Popfilter</li><li>Universal Audio Apollo</li></ul> },
        { title: "Monitoren en koptelefoons", extra: <ul className="text-sm text-muted-foreground space-y-1"><li>KRK G4 R8-studiomonitoren</li><li>Behringer HA400-koptelefoonversterker</li><li>DT880 Pro-koptelefoon</li><li>Scarlett Studio-koptelefoon</li></ul> },
        { title: "Software", extra: <ul className="text-sm text-muted-foreground space-y-1"><li>DAW Reaper</li><li>compressor-plug-ins</li><li>equalizers en reverbs</li><li>mastering-suite</li></ul> },
        { title: "Signaalbewerking", extra: <ul className="text-sm text-muted-foreground space-y-1"><li>dbx-equalizer</li></ul> },
      ]} />
    </Section>
    <Section dark title="Werkwijze">
      <Cards items={[
        { title: "Veilige data", text: "Alle sessies worden automatisch op meerdere schijven geback-upt. Klantgegevens bewaar ik volgens de AVG." },
        { title: "Workflow", text: "Sessies in een rustig tempo, met pauzes. Je kunt de opnames meteen terugluisteren." },
        { title: "Archief", text: "Projecten bewaar ik 12 maanden. Op verzoek langer, of je krijgt de bronbestanden mee." },
      ]} />
    </Section>
    <Section title="Technische specificaties">
      <ul className="max-w-3xl mx-auto list-disc pl-6 space-y-2 text-muted-foreground">
        <li>Je krijgt je bestanden als WAV, 24 bit / 48 kHz. Op verzoek ook MP3 of FLAC.</li>
        <li>Mastering volgens de LUFS-normen voor streaming (Spotify, Apple Music, YouTube, Tidal, Deezer, Amazon Music).</li>
        <li>Ook mastering voor cd en vinyl, en podcastformaten (Spotify for Podcasters, Apple Podcasts).</li>
        <li>Back-up op 3 losse schijven.</li>
      </ul>
    </Section>
    <Section dark title="Regio" intro={`De studio ligt in Venlo, aan de Laurens Janszoon Costerstraat. Openingstijden: ${NL.hours}.`} />
    <Cta title="Kom langs en hoor hoe de studio klinkt" text="Boek een sessie, dan gaan we aan de slag." actions={[
      { label: "Boek een sessie", to: "/nl/contact?rezerwuj=1", primary: true },
      { label: "Bekijk de prijzen", to: "/nl/prijzen" },
    ]} />
  </div>
);

export default NlStudio;


