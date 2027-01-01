import { Component } from 'react';

/**
 * Minimalist fallback if WebGL fails to initialize or throws during rendering.
 */
export default class UniverseErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="webgl-fallback" role="alert">
          <div className="webgl-fallback-card">
            <span className="hud-eyebrow">Renderizado 3D interrumpido</span>
            <h2 className="webgl-fallback-title">Nuestro pequeño universo</h2>
            <p className="webgl-fallback-text">
              Tu navegador no pudo iniciar o mantener la escena WebGL en este momento.
              Intenta recargar la página o abrirla en un navegador con aceleración gráfica activa.
            </p>
            <button
              type="button"
              className="star-action-primary"
              onClick={this.handleReload}
            >
              Recargar experiencia
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
