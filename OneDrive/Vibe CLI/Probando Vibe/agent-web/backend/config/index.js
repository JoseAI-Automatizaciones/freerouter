/**
 * @file config/index.js
 * @description Configuracion centralizada del backend agent-web
 * @author agent-web
 */

// ===== Entorno =====
const NODE_ENV = process.env.NODE_ENV || 'development';
const PORT = parseInt(process.env.PORT || '3002', 10);

// ===== OpenAI Configuration =====
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_ORGANIZATION = process.env.OPENAI_ORGANIZATION;
const OPENAI_BASE_URL = process.env.OPENAI_BASE_URL || 'https://api.openai.com';

// ===== Seguridad =====
const RATE_LIMIT_REQUESTS = parseInt(process.env.RATE_LIMIT_REQUESTS || '60', 10); // Requests por minuto
const RATE_LIMIT_WINDOW = parseInt(process.env.RATE_LIMIT_WINDOW || '60000', 10); // ms
const MAX_TOKENS_PER_REQUEST = parseInt(process.env.MAX_TOKENS_PER_REQUEST || '4000', 10);

// ===== Autenticacion de Clientes =====
// En produccion, esto deberia venir de una base de datos
const VALID_CLIENT_KEYS = process.env.VALID_CLIENT_KEYS?.split(',') || [];

// ===== CORS =====
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';
const CORS_METHODS = process.env.CORS_METHODS || 'GET, POST, OPTIONS, PUT, DELETE';
const CORS_HEADERS = process.env.CORS_HEADERS || 'Content-Type, Authorization, X-Client-Api-Key';

// ===== Logging =====
const LOG_LEVEL = process.env.LOG_LEVEL || 'info'; // debug, info, warn, error

// ===== Validacion al iniciar =====
if (!OPENAI_API_KEY && NODE_ENV === 'production') {
  console.error('❌ ERROR: OPENAI_API_KEY no esta configurado. El backend no funcionara sin el.');
  process.exit(1);
}

if (NODE_ENV === 'development' && !OPENAI_API_KEY) {
  console.warn('⚠️  WARNING: OPENAI_API_KEY no esta configurado. Usando modo demo (no funcional).');
}

// ===== Exportar configuracion =====
export {
  NODE_ENV,
  PORT,
  OPENAI_API_KEY,
  OPENAI_ORGANIZATION,
  OPENAI_BASE_URL,
  RATE_LIMIT_REQUESTS,
  RATE_LIMIT_WINDOW,
  MAX_TOKENS_PER_REQUEST,
  VALID_CLIENT_KEYS,
  CORS_ORIGIN,
  CORS_METHODS,
  CORS_HEADERS,
  LOG_LEVEL
};
