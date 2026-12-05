import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { NL } from "@/i18n/paths";

// Building blocks for the NL pages. Texts come only from Janusz's NL copy (v4, 5.12.2026).
export const Hero = ({ title, sub, lead, children, image }: { title: string; sub?: string; lead?: string; children?: ReactNode; image?: string }) => (
  <section
    className="section-padding bg-secondary relative"
    style={image ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)), url(${image})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
  >
    <div className="max-w-4xl mx-auto text-center relative z-10">
      <h1 className="heading-xl mb-6 text-white">
        {title}
        {sub && <span className="block text-primary">{sub}</span>}
      </h1>
      {lead && <p className="text-lead mb-8 text-white">{lead}</p>}
      {children}
    </div>
  </section>
);

export const Section = ({ title, intro, dark, children, id }: { title?: string; intro?: string; dark?: boolean; children?: ReactNode; id?: string }) => (
  <section id={id} className={`section-padding ${dark ? "bg-secondary" : "bg-background"}`}>
    <div className="max-w-6xl mx-auto">
      {title && <h2 className={`heading-lg text-center mb-4 ${dark ? "text-white" : ""}`}>{title}</h2>}
      {intro && <p className={`text-center mb-10 max-w-3xl mx-auto ${dark ? "text-white" : "text-muted-foreground"}`}>{intro}</p>}
      {children}
    </div>
  </section>
);

export const Cards = ({ items, cols = 3 }: { items: { title: string; text?: string; extra?: ReactNode }[]; cols?: 2 | 3 | 4 }) => (
  <div className={`grid grid-cols-1 md:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : cols === 4 ? "lg:grid-cols-4" : ""} gap-6`}>
    {items.map((i) => (
      <div key={i.title} className="service-card">
        <h3 className="text-lg font-semibold text-foreground mb-2">{i.title}</h3>
        {i.text && <p className="text-sm text-muted-foreground leading-relaxed">{i.text}</p>}
        {i.extra}
      </div>
    ))}
  </div>
);

export const Steps = ({ items }: { items: { title: string; text?: string }[] }) => (
  <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
    {items.map((s, n) => (
      <li key={s.title} className="text-center">
        <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-3">{n + 1}</div>
        <h3 className="font-semibold mb-1 text-white">{s.title}</h3>
        {s.text && <p className="text-sm text-white">{s.text}</p>}
      </li>
    ))}
  </ol>
);

export const Cta = ({ title, text, actions }: { title: string; text?: string; actions: { label: string; to: string; primary?: boolean; external?: boolean }[] }) => (
  <section className="section-padding bg-secondary">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="heading-md mb-6 text-white">{title}</h2>
      {text && <p className="text-lead mb-8 text-white">{text}</p>}
      <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
        {actions.map((a) => (
          <Button key={a.label} asChild variant={a.primary ? "default" : "outline"} className={a.primary ? "cta-primary" : "cta-outline"}>
            {a.external ? <a href={a.to}>{a.label}</a> : <Link to={a.to}>{a.label}</Link>}
          </Button>
        ))}
      </div>
    </div>
  </section>
);

export const Placeholder = () => (
  <p className="text-center text-muted-foreground py-6">{NL.placeholder}</p>
);


