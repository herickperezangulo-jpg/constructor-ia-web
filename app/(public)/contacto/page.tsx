import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Contacto" };

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="¿Tienes dudas? Hablemos"
        subtitle="Escríbenos por WhatsApp o déjanos tu mensaje. Te ayudamos a saber si Constructor IA es para ti."
      />
      <section className="container-x py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-ia/15 text-ia"><Icon name="wa" /></span>
            <h2 className="mt-4 font-display text-xl font-bold">WhatsApp directo</h2>
            <p className="mt-2 text-sm text-muted">La forma más rápida de resolver tus dudas y unirte a la comunidad.</p>
            <a href="https://wa.me/000000000" target="_blank" rel="noopener noreferrer" className="btn-ia mt-6">
              <Icon name="wa" className="h-4 w-4" /> Abrir WhatsApp
            </a>
          </div>

          <form className="card p-8" action="#" method="post">
            <h2 className="font-display text-xl font-bold">Envíanos un mensaje</h2>
            <div className="mt-5 space-y-4">
              <Field label="Nombre" type="text" placeholder="Tu nombre" />
              <Field label="Correo" type="email" placeholder="tu@correo.com" />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-muted">Mensaje</label>
                <textarea rows={4} placeholder="¿En qué te ayudamos?" className="w-full rounded-xl border border-line bg-surface/60 px-4 py-2.5 text-sm outline-none placeholder:text-faint focus:border-cyan/60" />
              </div>
              <button type="submit" className="btn-primary w-full">Enviar mensaje</button>
              <p className="text-center text-xs text-faint">Tus datos se tratan de forma segura y no se comparten con terceros.</p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-muted">{label}</label>
      <input {...props} className="w-full rounded-xl border border-line bg-surface/60 px-4 py-2.5 text-sm outline-none placeholder:text-faint focus:border-cyan/60" />
    </div>
  );
}
