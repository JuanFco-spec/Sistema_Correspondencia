// Cliente de la API. Agrega el token JWT en cada peticion.
function getToken() {
  return localStorage.getItem("token");
}

async function request(url, options = {}) {
  const headers = options.headers || {};
  const token = getToken();
  if (token) headers["Authorization"] = "Bearer " + token;

  // Si el body no es FormData, mandamos JSON
  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(options.body);
  }

  const res = await fetch("/api" + url, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (res.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
  }
  if (!res.ok || data.ok === false) {
    throw new Error(data.error || "Error en la peticion");
  }
  return data.data;
}

export const api = {
  get: (url) => request(url),
  post: (url, body) => request(url, { method: "POST", body }),
  put: (url, body) => request(url, { method: "PUT", body }),
  del: (url) => request(url, { method: "DELETE" }),
  // Para subir archivos (FormData)
  postForm: (url, formData) => request(url, { method: "POST", body: formData }),
  putForm: (url, formData) => request(url, { method: "PUT", body: formData }),
};

export function guardarSesion(token, usuario) {
  localStorage.setItem("token", token);
  localStorage.setItem("usuario", JSON.stringify(usuario));
}
export function obtenerUsuario() {
  try {
    const u = localStorage.getItem("usuario");
    if (!u || u === "undefined") return null;
    return JSON.parse(u);
  } catch (e) {
    return null;
  }
}
export function cerrarSesion() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
}
