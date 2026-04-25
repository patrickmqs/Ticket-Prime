/**
 * Configuração centralizada da API Base URL
 * Define o endpoint base do backend com fallback automático
 *
 * Para apontar para um deploy em produção, defina a chave 'API_URL'
 * no localStorage do navegador:
 *   localStorage.setItem('API_URL', 'https://seu-deploy.railway.app')
 */
export const API_BASE_URL = (() => {
  const configuredUrl = localStorage.getItem("API_URL");
  if (configuredUrl) {
    return configuredUrl.replace(/\/+$/, "");
  }

  if (window.location.hostname === "localhost") {
    return "http://localhost:5129";
  }

  // Fallback para produção — sobrescrever via localStorage se necessário
  return "http://localhost:5129";
})();
