/*!
 * Component.js - Biblioteca minimalista para criar componentes dinâmicos
 * Autor: Alessio
 * Uso: importar como módulo ou incluir via <script>
 */

const Component = {
  registry: {},

  /**
   * Registra um componente
   * @param {string} name - Nome do componente
   * @param {function} renderFn - Função que retorna HTML (string)
   */
  register(name, renderFn) {
    this.registry[name] = renderFn;
  },

  /**
   * Cria um componente dinamicamente
   * @param {string} name - Nome do componente registrado
   * @param {object} props - Propriedades passadas para o renderFn
   * @param {HTMLElement} target - Onde inserir (default: document.body)
   * @returns {HTMLElement} - Elemento criado
   */
  create(name, props = {}, target) {
    if (!this.registry[name]) {
      throw new Error(`Componente "${name}" não registrado.`);
    }
    const html = this.registry[name](props);
    const wrapper = document.createElement("div");
    wrapper.innerHTML = html.trim();
    const element = wrapper.firstElementChild;
    (target || document.body).appendChild(element);
    return element;
  }
};

// --- Exportação híbrida ---
// ES6 module
export { Component };
export default Component;

// CommonJS
if (typeof module !== "undefined" && module.exports) {
  module.exports = Component;
}

// Global (browser)
if (typeof window !== "undefined") {
  window.Component = Component;
}
