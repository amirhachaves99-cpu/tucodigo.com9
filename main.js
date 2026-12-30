const SUPABASE_URL = "";  // ej: https://abcd.supabase.co
const SUPABASE_KEY = "";  // clave publishable, nunca la secret

const $ = (id) => document.getElementById(id);

$("menuBtn").onclick = () => $("nav").classList.toggle("open");
$("nav").onclick = () => $("nav").classList.remove("open");

document.querySelectorAll("[data-service]").forEach((a) => {
  a.onclick = () => { $("servicio").value = a.dataset.service; };
});

$("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const d = {};
  ["nombre", "email", "servicio", "mensaje"].forEach((k) => d[k] = $(k).value.trim());

  const texto = `Hola TuCodigo.com, quiero hacer una consulta:\n• Nombre: ${d.nombre}\n• Email: ${d.email}\n• Servicio: ${d.servicio}\n• Mensaje: ${d.mensaje}`;
  $("waDirectLink").href = "https://api.whatsapp.com/send?phone=59896694680&text=" + encodeURIComponent(texto);
  $("waDirectLink").classList.add("show");
  $("formStatus").textContent = "Enviando...";

  try {
    if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error("Falta configurar Supabase");
    const r = await fetch(`${SUPABASE_URL}/rest/v1/consultas`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(d),
    });
    if (!r.ok) throw new Error(r.status);
    $("formStatus").textContent = "¡Recibimos tu consulta!";
    e.target.reset();
  } catch (err) {
    console.error(err);
    $("formStatus").textContent = "No pudimos guardarla. Envianosla con el botón de WhatsApp.";
  }
});

$("chatLauncher").onclick = () => { $("chatWidget").hidden = !$("chatWidget").hidden; };
$("chatClose").onclick = () => { $("chatWidget").hidden = true; };

function addMsg(text, cls) {
  const div = document.createElement("div");
  div.className = cls;
  div.textContent = text;
  $("chatMessages").appendChild(div);
  $("chatMessages").scrollTop = $("chatMessages").scrollHeight;
}

$("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = $("chatInput").value.trim();
  if (!q) return;
  addMsg(q, "user-msg");
  $("chatInput").value = "";
  const t = q.toLowerCase();
  let r = "Para avanzar, completá el formulario o escribinos por WhatsApp.";
  if (/web|p[aá]gina/.test(t)) r = "Hacemos webs rápidas y adaptadas a celular.";
  else if (/chat|bot|\bia\b/.test(t)) r = "Desarrollamos chatbots para web y WhatsApp.";
  else if (/\bapp\b|aplic|sistema/.test(t)) r = "Creamos aplicaciones y sistemas a medida.";
  else if (/precio|presupuesto|cu[aá]nto/.test(t)) r = "Depende del alcance. Escribinos para cotizar.";
  addMsg(r, "bot-msg");
});