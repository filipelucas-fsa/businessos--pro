/**
 * BusinessOS v1.3 — Environment initializer
 *
<<<<<<< HEAD
 * No longer needed for API keys — those are handled server-side.
 * This file is kept for future global environment setup.
 */
window.NVIDIA_API_KEY = '';
=======
 * Sets the NVIDIA API key as a global variable.
 * On Vercel deploy, the build command overwrites this file
 * with the actual key from Vercel Environment Variables.
 *
 * Local dev: copy env.example.js to env.js for the module import fallback.
 * The key is also read via dynamic import of env.js as a secondary source.
 */
window.NVIDIA_API_KEY = '';
>>>>>>> a8146b1e47ab9b285456b3f264b8ed2a51abead3
