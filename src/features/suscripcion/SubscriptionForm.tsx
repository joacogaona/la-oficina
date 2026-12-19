import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Button, CheckboxField, Notice, TextAreaField, TextField } from "../../design-system";
import { site } from "../../content/site";

type FieldName = "nombre" | "mail" | "telefono" | "direccion" | "barrio" | "codigoPostal" | "nota" | "deParteDe" | "website";
type Fields = Record<FieldName, string> & { regalo: boolean };
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "pending" | "success" | "error";

const emptyFields = (): Fields => ({ nombre: "", mail: "", telefono: "", direccion: "", barrio: "", codigoPostal: "", nota: "", deParteDe: "", website: "", regalo: false });
const required: Array<[FieldName, string]> = [
  ["nombre", "Escribí tu nombre."],
  ["mail", "Escribí un mail para responderte."],
  ["direccion", "Escribí la dirección de entrega."],
  ["barrio", "Escribí el barrio."],
  ["codigoPostal", "Escribí el código postal."],
];
/** Postal codes of the Ciudad de Buenos Aires: 1000 to 1499, with or without the CPA letters (C1431ACJ). Deliveries stay within the city for now. */
const CABA_POSTAL_CODE = /^C?\s*1[0-4]\d{2}(\s*[A-Z]{3})?$/i;
const fieldId = (name: FieldName) => `suscripcion-${name}`;

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  for (const [name, message] of required) if (!fields[name].trim()) errors[name] = message;
  if (fields.regalo && !fields.deParteDe.trim()) errors.deParteDe = "Escribí de parte de quién es el regalo.";
  if (fields.mail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.mail.trim())) errors.mail = "Revisá el mail: le falta algo.";
  if (fields.codigoPostal.trim() && !CABA_POSTAL_CODE.test(fields.codigoPostal.trim())) errors.codigoPostal = "Por ahora mandamos solo dentro de la Ciudad de Buenos Aires.";
  return errors;
}

/** Fields named for Formspree: `email` becomes the reply-to, `_subject` the mail subject and `_gotcha` the honeypot. Any endpoint that accepts JSON works. */
function payload(fields: Fields) {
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
    _gotcha: fields.website,
    enviado: new Date().toISOString(),
  };
}

/** Request form for the monthly subscription: the address comes here, the payment by the Mercado Pago link shown after. Without JavaScript it posts as a plain HTML form to the same endpoint. */
export function SubscriptionForm() {
  const [fields, setFields] = useState<Fields>(emptyFields);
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
    const found = validate(fields);
    if (Object.keys(found).length) {
      focusField.current = required.find(([name]) => found[name])?.[0] ?? (found.deParteDe ? "deParteDe" : "mail");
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
        body: JSON.stringify(payload(fields)), signal: controller.signal,
      });
      if (!response.ok) throw new Error(`El servicio respondió ${response.status}.`);
      setGift(fields.regalo);
      setStatus("success");
      setFields(emptyFields());
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timer);
      inFlight.current = false;
    }
  }

  if (status === "success") return <div ref={resultRef} tabIndex={-1} className="subscription-result office-stack">
    <Notice tone="success" title="Recibimos tus datos">
      {site.suscripcion.url
        ? <p>{gift
          ? "Para activar el regalo, pagá el primer mes en Mercado Pago. Se renueva cada mes: lo cancelás en Mercado Pago cuando quieras que termine."
          : "Para activar la suscripción, pagá el primer mes en Mercado Pago. Se renueva cada mes y la cancelás cuando quieras."}</p>
        : <p>Te escribimos al mail para coordinar el pago y el primer envío.</p>}
    </Notice>
    <div className="subscription-actions">
      {site.suscripcion.url && <a className="office-button office-button--primary" href={site.suscripcion.url}>Pagar en Mercado Pago</a>}
      <Button variant={site.suscripcion.url ? "quiet" : "secondary"} onClick={() => setStatus("idle")}>Hacer otro pedido</Button>
    </div>
  </div>;

  const pending = status === "pending";
  return <form className="subscription-form" action={site.formEndpoint} method="post" noValidate={enhanced} onSubmit={submit} aria-busy={pending}>
    <fieldset disabled={pending} className="subscription-fields">
      <legend className="office-sr-only">Datos para la suscripción</legend>
      {/* A gift: the address is the one who receives it; the mail and the payment are the giver's. Without JavaScript the field shows or hides with the box (CSS :has). */}
      <CheckboxField label="Es un regalo" id="suscripcion-regalo" name="regalo" value="sí" checked={fields.regalo} onChange={toggleGift} />
      <div className="subscription-gift">
        <TextField label="De parte de" id={fieldId("deParteDe")} name="deParteDe" autoComplete="name" required={fields.regalo} hint="Tu nombre, como querés que figure en el sobre." value={fields.deParteDe} error={errors.deParteDe} onChange={change("deParteDe")} />
      </div>
      <TextField label="Nombre" id={fieldId("nombre")} name="nombre" autoComplete="name" required hint={fields.regalo ? "De quien lo recibe." : undefined} value={fields.nombre} error={errors.nombre} onChange={change("nombre")} />
      <TextField label="Mail" id={fieldId("mail")} name="email" type="email" autoComplete="email" inputMode="email" required hint={fields.regalo ? "El tuyo: para confirmarte cada envío." : "Para confirmarte cada envío."} value={fields.mail} error={errors.mail} onChange={change("mail")} />
      <TextField label="Teléfono" id={fieldId("telefono")} name="telefono" type="tel" autoComplete="tel" inputMode="tel" hint="Por si hace falta coordinar la entrega." value={fields.telefono} error={errors.telefono} onChange={change("telefono")} />
      <TextField label="Dirección" id={fieldId("direccion")} name="direccion" autoComplete="street-address" required hint={fields.regalo ? "La de quien lo recibe: calle y número, piso y departamento." : "Calle y número, piso y departamento."} value={fields.direccion} error={errors.direccion} onChange={change("direccion")} />
      <div className="subscription-row">
        <TextField label="Barrio" id={fieldId("barrio")} name="barrio" autoComplete="address-level2" required value={fields.barrio} error={errors.barrio} onChange={change("barrio")} />
        <TextField label="Código postal" id={fieldId("codigoPostal")} name="codigoPostal" autoComplete="postal-code" required value={fields.codigoPostal} error={errors.codigoPostal} onChange={change("codigoPostal")} />
      </div>
      <TextAreaField label="Nota" id={fieldId("nota")} name="nota" rows={3} hint={fields.regalo ? "Horarios, portero, o unas palabras para quien lo recibe." : "Horarios o portero."} value={fields.nota} onChange={change("nota")} />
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
    <div><Button type="submit" pending={pending} pendingLabel="Enviando…">Enviar mis datos</Button></div>
  </form>;
}
