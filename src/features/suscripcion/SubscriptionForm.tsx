import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Button, CheckboxField, Notice, SelectField, TextAreaField, TextField } from "../../design-system";
import { site } from "../../content/site";

type FieldName = "nombre" | "mail" | "telefono" | "direccion" | "barrio" | "codigoPostal" | "dedicatoria" | "nota" | "deParteDe" | "website";
type Fields = Record<FieldName, string> & { regalo: boolean };
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "pending" | "success" | "error";

type Mode = "self" | "gift" | "choice";
const emptyFields = (mode: Mode): Fields => ({ dedicatoria: "", nombre: "", mail: "", telefono: "", direccion: "", barrio: "", codigoPostal: "", nota: "", deParteDe: "", website: "", regalo: mode === "gift" });
const required: Array<[FieldName, string]> = [
  ["nombre", "Escribí tu nombre."],
  ["mail", "Escribí un mail para responderte."],
  ["direccion", "Escribí la dirección de entrega."],
  ["barrio", "Escribí el barrio."],
  ["codigoPostal", "Escribí el código postal."],
];
/** Postal codes of the Ciudad de Buenos Aires: 1000 to 1499, with or without the CPA letters (C1431ACJ). Deliveries stay within the city for now. */
const postalPattern = String.raw`[Cc]?\s*1[0-4]\d{2}(\s*[A-Za-z]{3})?`;
const CABA_POSTAL_CODE = new RegExp("^" + postalPattern + "$");

function validate(fields: Fields, inquiry: boolean): Errors {
  const errors: Errors = {};
  for (const [name, message] of required) if ((!inquiry || name === "mail") && !fields[name].trim()) errors[name] = message;
  if (fields.regalo && errors.nombre) errors.nombre = "Escribí el nombre de quien recibe.";
  if (fields.regalo && !inquiry && !fields.deParteDe.trim()) errors.deParteDe = "Escribí de parte de quién es el regalo.";
  if (fields.mail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.mail.trim())) errors.mail = "Revisá el mail: le falta algo.";
  if (!inquiry && fields.codigoPostal.trim() && !CABA_POSTAL_CODE.test(fields.codigoPostal.trim())) errors.codigoPostal = "Por ahora mandamos solo dentro de la Ciudad de Buenos Aires.";
  return errors;
}

/** Fields named for Formspree: `email` becomes the reply-to, `_subject` the mail subject and `_gotcha` the honeypot. Any endpoint that accepts JSON works. */
function payload(fields: Fields, duration: string) {
  if (duration) return {
    pedido: "consulta-regalo", meses: duration, email: fields.mail.trim(), _gotcha: fields.website,
    _subject: `Consulta por regalo de ${duration} meses en un pago`,
  };
  return {
    pedido: fields.regalo ? "suscripcion-mensual-regalo" : "suscripcion-mensual",
    _subject: fields.regalo ? `Regalo de suscripción: ${fields.nombre.trim()}, de parte de ${fields.deParteDe.trim()}` : `Suscripción mensual: ${fields.nombre.trim()}`,
    regalo: fields.regalo ? "sí" : "no",
    deParteDe: fields.regalo ? fields.deParteDe.trim() : "",
    nombre: fields.nombre.trim(),
    email: fields.mail.trim(),
    telefono: fields.telefono.trim(),
    direccion: fields.direccion.trim(),
    barrio: fields.barrio.trim(),
    codigoPostal: fields.codigoPostal.trim(),
    nota: fields.nota.trim(),
    ...(fields.regalo && { dedicatoria: fields.dedicatoria.trim() }),
    _gotcha: fields.website,
    enviado: new Date().toISOString(),
  };
}

/** Request form for the monthly subscription: the address comes here, the payment by the Mercado Pago link shown after. Without JavaScript it posts as a plain HTML form to the same endpoint. */
export function SubscriptionForm({ mode, duration, onDuration }: {
  mode: Mode; duration: string; onDuration: (value: string) => void;
}) {
  const prefix = mode === "gift" ? "regalo" : "suscripcion";
  const fieldId = (name: FieldName) => `${prefix}-${name}`;
  const [fields, setFields] = useState<Fields>(() => emptyFields(mode));
  // A fixed term is a question for the team, never a recurring checkout.
  const inquiry = duration !== "";
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [gift, setGift] = useState(false);
  // Native validation stays on until React takes over the form, so the page degrades to a plain POST.
  const [enhanced, setEnhanced] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const focusField = useRef<FieldName | null>(null);
  const inFlight = useRef(false);
  useEffect(() => setEnhanced(true), []);
  useEffect(() => { if (status === "success" || status === "error") resultRef.current?.focus(); }, [status]);
  // After an invalid attempt, focus the first field with an error once its message is on the page.
  useEffect(() => {
    if (!focusField.current) return;
    document.getElementById(fieldId(focusField.current))?.focus();
    focusField.current = null;
  }, [errors]);

  const toggleGift = (event: ChangeEvent<HTMLInputElement>) => {
    const regalo = event.target.checked;
    setFields(current => ({ ...current, regalo }));
    if (!regalo && errors.deParteDe) setErrors(current => { const next = { ...current }; delete next.deParteDe; return next; });
  };

  const change = (name: FieldName) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    setFields(current => ({ ...current, [name]: value }));
    if (errors[name]) setErrors(current => { const next = { ...current }; delete next[name]; return next; });
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const found = validate(fields, inquiry);
    if (Object.keys(found).length) {
      focusField.current = found.deParteDe ? "deParteDe" : required.find(([name]) => found[name])?.[0] ?? "mail";
      setErrors(found);
      return;
    }
    inFlight.current = true;
    setStatus("pending");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(site.formEndpoint, {
        method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(payload(fields, duration)), signal: controller.signal,
      });
      if (!response.ok) throw new Error(`El servicio respondió ${response.status}.`);
      setGift(fields.regalo);
      setStatus("success");
      setFields(emptyFields(mode));
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timer);
      inFlight.current = false;
    }
  }

  if (status === "success") return <div ref={resultRef} tabIndex={-1} className="subscription-result office-stack">
    {inquiry ? <Notice tone="success" title="Recibimos tu consulta">
      <p>Te vamos a responder por mail sobre el regalo de {duration} meses. No se activó ninguna suscripción.</p>
    </Notice> : <Notice tone="success" title="Recibimos tus datos">
      {site.suscripcion.url
        ? <p>{gift
          ? "Para activar el regalo, pagá el primer mes en Mercado Pago. Se renueva cada mes: lo cancelás en Mercado Pago cuando quieras que termine."
          : "Para activar la suscripción, pagá el primer mes en Mercado Pago. Se renueva cada mes y la cancelás cuando quieras."}</p>
        : <p>Te escribimos al mail para coordinar el pago y el primer envío.</p>}
    </Notice>}
    <div className="subscription-actions">
      {!inquiry && site.suscripcion.url && <a className="office-button office-button--primary" href={site.suscripcion.url}>Pagar en Mercado Pago</a>}
      <Button variant={!inquiry && site.suscripcion.url ? "quiet" : "secondary"} onClick={() => { onDuration(""); setStatus("idle"); }}>Hacer otro pedido</Button>
    </div>
  </div>;

  const pending = status === "pending";
  return <form className="subscription-form" action={site.formEndpoint} method="post" noValidate={enhanced} onSubmit={submit} aria-busy={pending}>
    <fieldset disabled={pending} className="subscription-fields">
      <legend className="office-sr-only">{mode === "gift" ? "Datos del regalo" : "Datos para la suscripción"}</legend>
      {mode === "choice" && <CheckboxField label="Es un regalo" id="suscripcion-regalo" name="regalo" value="sí" checked={fields.regalo} onChange={toggleGift} />}
      {mode === "gift" && <>
        <input type="hidden" name="regalo" value="sí" />
        {enhanced && <SelectField label="Duración del regalo" name="duracion" required value={duration || "mensual"}
          onChange={e => { onDuration(e.target.value === "mensual" ? "" : e.target.value); setErrors({}); setStatus("idle"); }}>
          <option value="mensual">Mensual, hasta que lo canceles</option>
          {[3, 6, 12].map(months => <option value={months} key={months}>Consultar por {months} meses en un pago</option>)}
        </SelectField>}
      </>}
      {inquiry ? <>
        <p>La consulta no genera ningún cobro ni activa una suscripción.</p>
        <TextField label="Tu mail" id={fieldId("mail")} name="email" type="email" autoComplete="email" required value={fields.mail} error={errors.mail} onChange={change("mail")} />
      </> : <>
        {mode !== "self" && <div className="subscription-gift">
          <TextField label="De parte de" id={fieldId("deParteDe")} name="deParteDe" autoComplete="name" required={fields.regalo} hint="Tu nombre, como querés que figure en el sobre." value={fields.deParteDe} error={errors.deParteDe} onChange={change("deParteDe")} />
        </div>}
        <TextField label={fields.regalo ? "Nombre de quien recibe" : "Nombre"} id={fieldId("nombre")} name="nombre" autoComplete={fields.regalo ? "section-recibe name" : "name"} required value={fields.nombre} error={errors.nombre} onChange={change("nombre")} />
        <TextField label={fields.regalo ? "Tu mail" : "Mail"} id={fieldId("mail")} name="email" type="email" autoComplete="email" inputMode="email" required hint="Para confirmarte cada envío." value={fields.mail} error={errors.mail} onChange={change("mail")} />
        <TextField label="Teléfono" id={fieldId("telefono")} name="telefono" type="tel" autoComplete="tel" inputMode="tel" hint="Por si hace falta coordinar la entrega." value={fields.telefono} error={errors.telefono} onChange={change("telefono")} />
        <TextField label={fields.regalo ? "Dirección de quien recibe" : "Dirección"} id={fieldId("direccion")} name="direccion" autoComplete="street-address" required hint="Calle y número, piso y departamento." value={fields.direccion} error={errors.direccion} onChange={change("direccion")} />
        <div className="subscription-row">
          <TextField label="Barrio" id={fieldId("barrio")} name="barrio" autoComplete="address-level2" required value={fields.barrio} error={errors.barrio} onChange={change("barrio")} />
          <TextField label="Código postal" id={fieldId("codigoPostal")} name="codigoPostal" autoComplete="postal-code" pattern={postalPattern} title="Código postal de la Ciudad de Buenos Aires" required value={fields.codigoPostal} error={errors.codigoPostal} onChange={change("codigoPostal")} />
        </div>
        {mode === "gift" && <TextAreaField label="Dedicatoria" id={fieldId("dedicatoria")} name="dedicatoria" rows={3} hint="Unas palabras para quien recibe el primer sobre." value={fields.dedicatoria} onChange={change("dedicatoria")} />}
        <TextAreaField label="Nota" id={fieldId("nota")} name="nota" rows={3} hint={mode === "choice" && fields.regalo ? "Horarios, portero o unas palabras para quien lo recibe." : "Horarios o portero."} value={fields.nota} onChange={change("nota")} />
      </>}
      <div className="subscription-honeypot" aria-hidden="true">
        <label htmlFor={fieldId("website")}>Dejá este campo vacío</label>
        <input id={fieldId("website")} name="_gotcha" tabIndex={-1} autoComplete="off" value={fields.website} onChange={change("website")} />
      </div>
    </fieldset>
    {status === "error" && <div ref={resultRef} tabIndex={-1} className="subscription-result">
      <Notice tone="error" title="No pudimos confirmar el envío">
        <p>Tus datos siguen en el formulario: podés reintentar. Si vuelve a fallar, mandanos una carta con los mismos datos a <a href="/#cartas">la dirección de la Oficina</a>.</p>
      </Notice>
    </div>}
    <div><Button type="submit" pending={pending} pendingLabel="Enviando…">{inquiry ? "Enviar consulta" : "Enviar mis datos"}</Button></div>
  </form>;
}
