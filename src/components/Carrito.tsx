import { useEffect, useState } from 'react';

export interface ItemCarrito {
  slug: string;
  titulo: string;
  precio?: string;
  enlacePago?: string;
}

interface Props {
  items: ItemCarrito[];
  whatsappLink: string;
  contactoPendiente: boolean;
}

const CLAVE = 'piroforo-carrito';

export default function Carrito({ items, whatsappLink, contactoPendiente }: Props) {
  const [seleccion, setSeleccion] = useState<string[]>([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) {
        const parsed: unknown = JSON.parse(guardado);
        if (Array.isArray(parsed)) {
          setSeleccion(parsed.filter((s): s is string => typeof s === 'string'));
        }
      }
    } catch {
      // Almacenamiento no disponible: el carrito funciona solo en esta sesión.
    }
    setCargado(true);
  }, []);

  useEffect(() => {
    if (!cargado) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(seleccion));
    } catch {
      // Sin persistencia; no es un error de la selección.
    }
  }, [seleccion, cargado]);

  const elegidos = items.filter((item) => seleccion.includes(item.slug));
  const conPago = elegidos.filter((item) => item.enlacePago);
  const sinPago = elegidos.filter((item) => !item.enlacePago);

  const alternar = (slug: string) => {
    setSeleccion((actual) =>
      actual.includes(slug) ? actual.filter((s) => s !== slug) : [...actual, slug],
    );
  };

  const mensaje = [
    'Hola Piróforo, quiero confirmar este pedido:',
    '',
    ...elegidos.map((item) => `- ${item.titulo}${item.precio ? ` (${item.precio})` : ''}`),
  ].join('\n');
  const enlaceWhatsapp = `${whatsappLink}?text=${encodeURIComponent(mensaje)}`;

  return (
    <section class="carrito" aria-label="Carrito de ediciones digitales">
      <div class="carrito-cabecera">
        <h2>Tu selección</h2>
        <span class="badge badge-venta" aria-live="polite">{elegidos.length} obra(s)</span>
      </div>

      <p class="nota">
        Tu selección se guarda en este navegador. El pago ocurre en la plataforma elegida;
        el enlace de descarga se entrega después de confirmar el pedido.
      </p>

      <ul class="carrito-lista">
        {items.map((item) => {
          const activo = seleccion.includes(item.slug);
          return (
            <li key={item.slug}>
              <label>
                <input
                  type="checkbox"
                  checked={activo}
                  onChange={() => alternar(item.slug)}
                />
                <span>
                  <strong>{item.titulo}</strong>
                  {item.precio && <small>{item.precio}</small>}
                  {!item.enlacePago && <small>Sin enlace de pago activo</small>}
                </span>
              </label>
              {activo && item.enlacePago && (
                <a href={item.enlacePago} target="_blank" rel="noopener noreferrer">Ir a pagar</a>
              )}
            </li>
          );
        })}
      </ul>

      {elegidos.length === 0 && <p class="nota">Marca las ediciones que quieres llevar.</p>}

      {sinPago.length > 0 && (
        <div class="aviso">
          <strong>Pendiente de enlace.</strong> {sinPago.map((i) => i.titulo).join(', ')} todavía
          no tiene enlace de pago. No se puede finalizar el pedido.
        </div>
      )}

      <div class="carrito-acciones">
        <a
          class="btn btn-primary"
          href={contactoPendiente ? undefined : enlaceWhatsapp}
          aria-disabled={contactoPendiente || elegidos.length === 0}
        >
          Confirmar pedido por WhatsApp
        </a>
        <button
          class="btn btn-ghost carrito-vaciar"
          type="button"
          onClick={() => setSeleccion([])}
          disabled={elegidos.length === 0}
        >
          Vaciar selección
        </button>
      </div>

      {contactoPendiente && (
        <p class="nota">El número de WhatsApp y los enlaces de pago están pendientes de datos reales.</p>
      )}
      {conPago.length > 0 && !contactoPendiente && (
        <p class="nota">Abre el enlace de pago de cada título antes de confirmar por WhatsApp.</p>
      )}
    </section>
  );
}
