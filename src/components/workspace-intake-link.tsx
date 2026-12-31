const intakeUrl = "https://docs.google.com/forms/d/e/1FAIpQLSctDecO_CCiqQvbnYV67m_axlp0Otm9udlePyId2Co2io2B9A/viewform";

export function WorkspaceIntakeLink({ listing = false }: { listing?: boolean }) {
  return (
    <section className="business-trust-note" aria-label="Online request">
      <h2>Send your request online</h2>
      <p>Use the Google Forms request form. Your submission is stored privately for review. You do not need a Google account.</p>
      {listing && <p>For a listing, include your role, confirmation that you may represent the business, and public facts we can verify. Photos require separate rights confirmation.</p>}
      <a className="business-primary-action" href={intakeUrl}>Open online request form</a>
      <p lang="es">Envía tu solicitud mediante Google Forms. Se registra de forma privada para revisión; no necesitas una cuenta de Google.</p>
      {listing && <p lang="es">Para solicitar una ficha, incluye tu función, confirma que puedes representar al negocio y facilita datos públicos verificables. Las fotos requieren una autorización aparte.</p>}
      <p lang="es"><a href={intakeUrl}>Abrir formulario en línea</a></p>
      <p>Prefer not to use Google Forms? <a href="tel:+18654846632">Call</a>, <a href="sms:+18654846632">text</a>, or <a href="mailto:masondanieltorres@gmail.com">email us</a>; you can also prepare an email draft below.</p>
      <p lang="es">También puedes llamarnos, enviarnos un mensaje o preparar un borrador de correo electrónico.</p>
    </section>
  );
}
