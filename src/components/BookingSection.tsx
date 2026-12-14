import React, { useEffect, useState } from 'react';
import { AlertCircle, CalendarCheck, CheckCircle2, Send } from 'lucide-react';
import { SERVICES, ServicePackage } from '../data/content';
import { BalloonClusterSvg } from './FestiveAccents';

interface BookingSectionProps {
  selectedService: ServicePackage['id'] | 'a-medida';
  onServiceChange: (value: ServicePackage['id'] | 'a-medida') => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
  isMobileMode: boolean;
}

interface FormErrors {
  nombre?: string;
  telefono?: string;
  fecha?: string;
  servicio?: string;
}

interface SubmittedData {
  nombre: string;
  telefono: string;
  fecha: string;
  servicioLabel: string;
  comentario: string;
}

const SERVICE_OPTIONS: { value: ServicePackage['id'] | 'a-medida'; label: string }[] = [
  ...SERVICES.map((s) => ({
    value: s.id,
    label: `${s.name} — ${s.priceFormatted}`,
  })),
  { value: 'a-medida', label: 'A medida / Necesito asesoramiento' },
];

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedService,
  onServiceChange,
  nameInputRef,
  isMobileMode,
}) => {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState('');
  const [servicio, setServicio] = useState<ServicePackage['id'] | 'a-medida'>(
    selectedService
  );
  const [comentario, setComentario] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);

  useEffect(() => {
    setServicio(selectedService);
  }, [selectedService]);

  const todayIso = new Date().toISOString().split('T')[0];

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (nombre.trim().length < 2) {
      next.nombre = 'Por favor, indícanos tu nombre.';
    }
    const cleanPhone = telefono.replace(/[\s\-()]/g, '');
    if (!/^(\+34)?[6789]\d{8}$/.test(cleanPhone)) {
      next.telefono = 'Introduce un número de teléfono válido en España (9 dígitos).';
    }
    if (!fecha) {
      next.fecha = 'Selecciona la fecha prevista para la celebración.';
    }
    if (!servicio) {
      next.servicio = 'Elige uno de nuestros servicios.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const option =
      SERVICE_OPTIONS.find((opt) => opt.value === servicio)?.label ?? servicio;

    setSubmitted({
      nombre: nombre.trim(),
      telefono: telefono.trim(),
      fecha,
      servicioLabel: option,
      comentario: comentario.trim(),
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setNombre('');
    setTelefono('');
    setFecha('');
    setComentario('');
    setErrors({});
  };

  const formatDateEs = (isoDate: string) => {
    const [year, month, day] = isoDate.split('-');
    if (!year || !month || !day) return isoDate;
    return `${day}/${month}/${year}`;
  };

  return (
    <section
      id="reservar"
      className={`relative overflow-hidden ${
        isMobileMode
          ? 'py-12 scroll-mt-16'
          : 'py-20 lg:py-24 scroll-mt-20'
      }`}
      style={{
        backgroundColor: 'var(--bg-soft)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      {!isMobileMode && (
        <>
          <BalloonClusterSvg
            variant="left"
            className="hidden xl:block pointer-events-none absolute top-14 left-4 w-32 h-40 opacity-80"
          />
          <BalloonClusterSvg
            variant="right"
            className="hidden xl:block pointer-events-none absolute bottom-10 right-6 w-36 h-44 opacity-80"
          />
        </>
      )}

      <div
        className={
          isMobileMode
            ? 'px-4 relative z-10'
            : 'max-w-[1320px] mx-auto px-6 lg:px-10 relative z-10'
        }
      >
        <div
          className={
            isMobileMode
              ? 'flex flex-col gap-6'
              : 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start'
          }
        >
          {/* Texto explicativo */}
          <div className={isMobileMode ? '' : 'lg:col-span-5 lg:pt-4'}>
            <p
              className={
                isMobileMode
                  ? 'text-xs font-semibold mb-1.5'
                  : 'text-sm font-semibold mb-2.5'
              }
              style={{ color: 'var(--brand-pink)' }}
            >
              Sin compromiso hasta confirmar fecha
            </p>
            <h2
              className={`font-display font-bold headline-balance tracking-[-0.015em] ${
                isMobileMode
                  ? 'text-[1.6rem] leading-[1.16] mb-3'
                  : 'text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.14] mb-5'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              Reservar fecha para tu cumpleaños
            </h2>
            <p
              className={
                isMobileMode
                  ? 'text-sm leading-[1.65] mb-5'
                  : 'text-[16px] leading-[1.7] mb-8'
              }
              style={{ color: 'var(--ink-secondary)' }}
            >
              Cuéntanos qué día celebráis, el servicio que te encaja y si ya tenéis
              temática pensada. Te respondemos por teléfono o WhatsApp en menos de
              24 horas para confirmar disponibilidad.
            </p>

            <ol className={isMobileMode ? 'space-y-3' : 'space-y-4'}>
              {[
                {
                  step: '01',
                  title: 'Envía tu solicitud',
                  text: 'Indica tu nombre, teléfono, la fecha deseada y el pack que prefieres.',
                },
                {
                  step: '02',
                  title: 'Definimos colores y temática',
                  text: 'Te proponemos paleta, mosaico de globos y detalles de papelería a medida.',
                },
                {
                  step: '03',
                  title: 'Montamos y disfrutas',
                  text: 'Llegamos antes de la fiesta para dejarlo impecable antes de que lleguen los invitados.',
                },
              ].map((item) => (
                <li key={item.step} className="flex items-start gap-3">
                  <span
                    className="font-display font-bold text-sm tabular-nums pt-0.5 shrink-0"
                    style={{ color: 'var(--brand-pink)' }}
                  >
                    {item.step}.
                  </span>
                  <div>
                    <h3
                      className="text-sm font-bold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-[13px] leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Formulario */}
          <div className={isMobileMode ? '' : 'lg:col-span-7'}>
            <div className={`card-surface ${isMobileMode ? 'p-5' : 'p-7 lg:p-10'}`}>
              {submitted ? (
                <div className="py-4 text-center max-w-lg mx-auto">
                  <div
                    className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--bg-accent-tint)',
                      color: 'var(--brand-pink)',
                    }}
                  >
                    <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h3
                    className="font-display font-bold text-xl sm:text-2xl mb-2"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    ¡Solicitud de reserva recibida!
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    Gracias, <strong>{submitted.nombre}</strong>. Hemos registrado tu
                    petición y te llamaremos al{' '}
                    <strong className="tabular-nums">{submitted.telefono}</strong> para
                    confirmar disponibilidad para el{' '}
                    <strong className="tabular-nums">
                      {formatDateEs(submitted.fecha)}
                    </strong>
                    .
                  </p>

                  <div
                    className="text-left p-4 mb-6 space-y-2 text-sm"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderRadius: 'calc(var(--radius-card) - 6px)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <p>
                      <span style={{ color: 'var(--ink-muted)' }}>Servicio: </span>
                      <strong style={{ color: 'var(--ink-primary)' }}>
                        {submitted.servicioLabel}
                      </strong>
                    </p>
                    <p>
                      <span style={{ color: 'var(--ink-muted)' }}>
                        Fecha solicitada:{' '}
                      </span>
                      <strong
                        className="tabular-nums"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {formatDateEs(submitted.fecha)}
                      </strong>
                    </p>
                    {submitted.comentario && (
                      <p>
                        <span style={{ color: 'var(--ink-muted)' }}>
                          Comentario:{' '}
                        </span>
                        <span style={{ color: 'var(--ink-primary)' }}>
                          {submitted.comentario}
                        </span>
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-secondary min-h-[44px] px-6 py-2.5 text-sm font-semibold cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div
                    className="flex items-center gap-2.5 pb-3.5 mb-1"
                    style={{ borderBottom: '1px solid var(--border-subtle)' }}
                  >
                    <CalendarCheck
                      className="w-5 h-5"
                      style={{ color: 'var(--brand-pink)' }}
                      aria-hidden="true"
                    />
                    <h3
                      className="font-display font-bold text-lg sm:text-xl"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      Formulario de reserva
                    </h3>
                  </div>

                  <div
                    className={
                      isMobileMode
                        ? 'grid grid-cols-1 gap-4'
                        : 'grid grid-cols-1 sm:grid-cols-2 gap-5'
                    }
                  >
                    {/* Nombre */}
                    <div>
                      <label
                        htmlFor="booking-nombre"
                        className="block text-sm font-semibold mb-1.5"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        Nombre *
                      </label>
                      <input
                        ref={nameInputRef}
                        id="booking-nombre"
                        type="text"
                        autoComplete="name"
                        placeholder="Ej. María López"
                        value={nombre}
                        onChange={(e) => {
                          setNombre(e.target.value);
                          if (errors.nombre)
                            setErrors((prev) => ({ ...prev, nombre: undefined }));
                        }}
                        aria-invalid={Boolean(errors.nombre)}
                        className="w-full min-h-[48px] px-4 py-2.5 text-base rounded-xl outline-none transition-colors"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          border: errors.nombre
                            ? '1.5px solid #c62828'
                            : '1px solid var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        }}
                      />
                      {errors.nombre && (
                        <p className="mt-1.5 text-xs font-medium text-[#c62828] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.nombre}</span>
                        </p>
                      )}
                    </div>

                    {/* Teléfono */}
                    <div>
                      <label
                        htmlFor="booking-telefono"
                        className="block text-sm font-semibold mb-1.5"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        Teléfono *
                      </label>
                      <input
                        id="booking-telefono"
                        type="tel"
                        autoComplete="tel"
                        placeholder="Ej. 612 345 678"
                        value={telefono}
                        onChange={(e) => {
                          setTelefono(e.target.value);
                          if (errors.telefono)
                            setErrors((prev) => ({ ...prev, telefono: undefined }));
                        }}
                        aria-invalid={Boolean(errors.telefono)}
                        className="w-full min-h-[48px] px-4 py-2.5 text-base rounded-xl outline-none transition-colors tabular-nums"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          border: errors.telefono
                            ? '1.5px solid #c62828'
                            : '1px solid var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        }}
                      />
                      {errors.telefono && (
                        <p className="mt-1.5 text-xs font-medium text-[#c62828] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.telefono}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div
                    className={
                      isMobileMode
                        ? 'grid grid-cols-1 gap-4'
                        : 'grid grid-cols-1 sm:grid-cols-2 gap-5'
                    }
                  >
                    {/* Fecha para celebración */}
                    <div>
                      <label
                        htmlFor="booking-fecha"
                        className="block text-sm font-semibold mb-1.5"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        Fecha para celebración *
                      </label>
                      <input
                        id="booking-fecha"
                        type="date"
                        min={todayIso}
                        value={fecha}
                        onChange={(e) => {
                          setFecha(e.target.value);
                          if (errors.fecha)
                            setErrors((prev) => ({ ...prev, fecha: undefined }));
                        }}
                        aria-invalid={Boolean(errors.fecha)}
                        className="w-full min-h-[48px] px-4 py-2.5 text-base rounded-xl outline-none transition-colors tabular-nums"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          border: errors.fecha
                            ? '1.5px solid #c62828'
                            : '1px solid var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        }}
                      />
                      {errors.fecha && (
                        <p className="mt-1.5 text-xs font-medium text-[#c62828] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.fecha}</span>
                        </p>
                      )}
                    </div>

                    {/* Servicio (desplegable) */}
                    <div>
                      <label
                        htmlFor="booking-servicio"
                        className="block text-sm font-semibold mb-1.5"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        Servicio *
                      </label>
                      <select
                        id="booking-servicio"
                        value={servicio}
                        onChange={(e) => {
                          const val = e.target.value as
                            | ServicePackage['id']
                            | 'a-medida';
                          setServicio(val);
                          onServiceChange(val);
                        }}
                        className="w-full min-h-[48px] px-4 py-2.5 text-base rounded-xl outline-none transition-colors cursor-pointer"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Comentario */}
                  <div>
                    <label
                      htmlFor="booking-comentario"
                      className="block text-sm font-semibold mb-1.5"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      Comentario
                    </label>
                    <textarea
                      id="booking-comentario"
                      rows={isMobileMode ? 3 : 4}
                      placeholder="Cuéntanos la edad que cumple, temática o colores favoritos, número aproximado de invitados y dónde será la celebración..."
                      value={comentario}
                      onChange={(e) => setComentario(e.target.value)}
                      className="w-full px-4 py-3 text-base rounded-xl outline-none transition-colors resize-y"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    />
                  </div>

                  <div
                    className={
                      isMobileMode
                        ? 'pt-2 flex flex-col gap-3'
                        : 'pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4'
                    }
                  >
                    <button
                      type="submit"
                      className={`btn-primary min-h-[48px] px-8 py-3 text-[15px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isMobileMode ? 'w-full order-1' : 'order-2'
                      }`}
                      style={{ outlineColor: 'var(--brand-pink)' }}
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Solicitar reserva</span>
                    </button>
                    <p
                      className={`text-xs leading-relaxed ${
                        isMobileMode ? 'order-2 text-center' : 'order-1 max-w-xs'
                      }`}
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Usaremos tus datos únicamente para confirmar disponibilidad y
                      enviarte el presupuesto de tu celebración.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
