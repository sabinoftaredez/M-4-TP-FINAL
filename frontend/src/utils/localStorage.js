// ===============================
// FUNCIONES AUTH TOKEN
// ===============================
export function guardarToken(token) {
    localStorage.setItem('token', token);
    console.log('✅ Token guardado en localStorage');
}

export function cargarToken() {
    const token = localStorage.getItem('token');
    console.log('📂 Token cargado desde localStorage:', !!token);
    return token;
}

export function eliminarToken() {
    localStorage.removeItem('token');
    console.log('🗑️ Token eliminado de localStorage');
}