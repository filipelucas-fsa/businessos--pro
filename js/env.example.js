/**
 * BusinessOS v1.3 — AI Configuration
 *
 * Arquivo de configuração da NVIDIA API Key.
 * 
 * IMPORTANTE: Este arquivo contém sua chave secreta de API.
 * Ele NUNCA deve ser versionado no Git (já está no .gitignore).
 *
 * Para configurar:
 * 1. Copie este arquivo como "env.js" na mesma pasta
 * 2. Substitua "sua_chave_aqui" pela sua NVIDIA API Key
 * 3. Sua chave está disponível em: https://build.nvidia.com/
 *
 * Exemplo:
 *   export const NVIDIA_API_KEY = 'nvapi-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
 *
 * NOTA: Para deploy na Vercel, a chave é injetada automaticamente via
 *       o arquivo js/env-init.js pelo comando de build. Veja vercel.json.
 */
export const NVIDIA_API_KEY = 'sua_chave_aqui';