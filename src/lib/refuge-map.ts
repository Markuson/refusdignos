import L from 'leaflet';
import { groupPins, spreadPins, type PinGroup, type Point } from './pin-groups';

const TILES = 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png';
const CREDIT =
  'Datos: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, SRTM | ' +
  'Mapa: © <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)';

const MAX_ZOOM = 16;
/** Closest zoom when all the refuges are framed, for when they are few and near. */
const MAX_FRAME_ZOOM = 13;
const PIN = { width: 54, height: 65 };
const GROUP_PIN = { width: 62, height: 74 };
/** Room that a pin takes, with the number of a group. */
const PIN_ROOM = { width: 70, height: 80 };
/** Room for the name over a pin that has the keyboard focus. */
const NAME_ROOM = 48;
const CARD_WIDTH = 270;
/** Room for the buttons at the left of an open card. */
const CARD_LEFT = 64;
const CARD_MARGIN = 12;
/** The credit takes two lines on a phone. No pin in use stays under it. */
const CREDIT_HEIGHT = 40;

interface Refuge {
  name: string;
  position: L.LatLng;
  card: HTMLTemplateElement;
}

interface Pin {
  refuges: Refuge[];
  position: L.LatLng;
  button: HTMLButtonElement;
}

/**
 * Starts the map of a `RefugeMap.astro` frame and returns the function that
 * removes it. Page transitions replace the DOM without reloading scripts, so
 * every visit needs its own setup, and a teardown before the page is swapped.
 */
export function setupRefugeMap(frame: HTMLElement): () => void {
  const canvas = frame.querySelector<HTMLElement>('[data-map-canvas]');
  const pinTemplate = frame.querySelector<HTMLTemplateElement>('[data-map-pin]');
  const zoomIn = frame.querySelector<HTMLButtonElement>('[data-map-zoom-in]');
  const zoomOut = frame.querySelector<HTMLButtonElement>('[data-map-zoom-out]');
  const frameAll = frame.querySelector<HTMLButtonElement>('[data-map-frame-all]');
  const refuges = [...frame.querySelectorAll<HTMLTemplateElement>('[data-map-refuge]')].map(
    (card): Refuge => ({
      name: card.dataset.name ?? '',
      position: L.latLng(Number(card.dataset.lat), Number(card.dataset.lng)),
      card,
    })
  );
  if (!canvas || !pinTemplate || !zoomIn || !zoomOut || !frameAll || refuges.length === 0) {
    return () => {};
  }

  const controller = new AbortController();
  const { signal } = controller;
  const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const map = L.map(canvas, {
    zoomControl: false,
    maxZoom: MAX_ZOOM,
    zoomSnap: 0.25,
    zoomAnimation: animate,
    fadeAnimation: animate,
    markerZoomAnimation: animate,
    inertia: animate,
  });
  if (!animate) {
    // Leaflet has no option for this: the arrow keys and an opening card also move the map.
    const panBy = map.panBy.bind(map);
    map.panBy = (offset, options) => panBy(offset, { ...options, animate: false });
  }
  map.attributionControl.setPrefix(false);
  L.tileLayer(TILES, { maxNativeZoom: 15, maxZoom: MAX_ZOOM, attribution: CREDIT }).addTo(map);

  const layer = L.layerGroup().addTo(map);
  let pins: Pin[] = [];
  let drawnZoom: number | undefined;
  let open: { refuge: Refuge; popup: L.Popup } | undefined;
  let dragged = false;
  let zoomAnimating = false;

  const pinOf = (refuge: Refuge) => pins.find((pin) => pin.refuges.includes(refuge));

  const showAll = (options?: L.FitBoundsOptions) =>
    map.fitBounds(L.latLngBounds(refuges.map(({ position }) => position)), {
      paddingTopLeft: [92, 76],
      paddingBottomRight: [36, CREDIT_HEIGHT],
      maxZoom: MAX_FRAME_ZOOM,
      ...options,
    });

  const markOpenPin = () => {
    for (const { refuges: members, button } of pins) {
      if (members.length === 1) {
        button.setAttribute('aria-expanded', String(members[0] === open?.refuge));
      }
    }
  };

  const closeCard = () => {
    if (!open) return;
    const { refuge, popup } = open;
    popup.remove();
    pinOf(refuge)?.button.focus({ preventScroll: true });
  };

  const openCard = (refuge: Refuge, position: L.LatLng) => {
    const card = refuge.card.content.firstElementChild?.cloneNode(true);
    if (!(card instanceof HTMLElement)) return;
    const width = Math.min(CARD_WIDTH, map.getSize().x - CARD_LEFT - CARD_MARGIN);
    const popup = L.popup({
      closeButton: false,
      closeOnEscapeKey: false,
      minWidth: width,
      maxWidth: width,
      // 7 is where Leaflet puts the tip of the card; 4 keeps it just over the pin.
      offset: [0, 7 + 4 - PIN.height],
      autoPanPaddingTopLeft: [CARD_LEFT, CARD_MARGIN],
      autoPanPaddingBottomRight: [CARD_MARGIN, PIN.height + CREDIT_HEIGHT],
    })
      .setLatLng(position)
      .setContent(card);
    card.querySelector('[data-card-close]')?.addEventListener('click', closeCard);
    popup.openOn(map);
    // Only opening it moves the map: later, a zoom must not bring back a card out of view.
    popup.options.autoPan = false;
    // Leaflet keeps the wheel inside a card, but Ctrl and wheel must zoom the map from there too.
    if (card.parentElement) {
      L.DomEvent.off(card.parentElement, 'wheel', L.DomEvent.stopPropagation);
    }
    open = { refuge, popup };
    markOpenPin();
    card.focus({ preventScroll: true });
  };

  const zoomToGroup = (members: Refuge[]) => {
    map.closePopup();
    const bounds = L.latLngBounds(members.map(({ position }) => position));
    const fit = map.getBoundsZoom(bounds, false, L.point(120, 160));
    // A wide group may fit only at the current zoom, but it must always come closer.
    const zoom = Math.min(MAX_ZOOM, Math.max(fit, map.getZoom() + 1));
    // The pins stand over their position, so the middle of the group is a bit higher.
    const center = map.project(bounds.getCenter(), zoom).subtract([0, GROUP_PIN.height / 2]);
    map.flyTo(map.unproject(center, zoom), zoom, { animate, duration: 0.8 });
  };

  const addPin = ({ x, y, members }: PinGroup<Point & { refuge: Refuge }>, zoom: number) => {
    const button = pinTemplate.content.firstElementChild?.cloneNode(true);
    if (!(button instanceof HTMLButtonElement)) return;
    const pin: Pin = {
      refuges: members.map(({ refuge }) => refuge),
      position: map.unproject([x, y], zoom),
      button,
    };
    const isGroup = members.length > 1;
    const { width, height } = isGroup ? GROUP_PIN : PIN;
    const name = button.querySelector<HTMLElement>('[data-pin-name]');
    const count = button.querySelector('[data-pin-count]');
    if (name) name.textContent = isGroup ? `${members.length} refugios` : pin.refuges[0].name;
    if (count && isGroup) count.textContent = String(members.length);
    if (isGroup) button.setAttribute('aria-label', `${members.length} refugios: acercar el mapa`);

    button.addEventListener('click', (event) => {
      // Otherwise the map takes it as a click on itself, which closes the card.
      event.stopPropagation();
      // The mouse button that ends a drag also clicks. A click from the keyboard has no detail.
      if (dragged && event.detail > 0) return;
      if (isGroup) zoomToGroup(pin.refuges);
      else openCard(pin.refuges[0], pin.position);
    });
    button.addEventListener('dblclick', (event) => event.stopPropagation());
    button.addEventListener('focus', () => {
      if (!button.matches(':focus-visible')) return;
      const side = Math.max(width, name?.clientWidth ?? 0) / 2;
      map.panInside(pin.position, {
        paddingTopLeft: [CARD_LEFT + side, height + NAME_ROOM],
        paddingBottomRight: [side, CREDIT_HEIGHT],
      });
    });

    L.marker(pin.position, {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: '',
        html: button,
        iconSize: [width, height],
        iconAnchor: [width / 2, height],
      }),
    }).addTo(layer);
    pins.push(pin);
  };

  const draw = () => {
    const zoom = map.getZoom();
    if (zoom === drawnZoom) return;
    drawnZoom = zoom;

    const focused = pins.find(({ button }) => button === document.activeElement)?.refuges[0];
    const focusInCard = open?.popup.getElement()?.contains(document.activeElement);
    layer.clearLayers();
    pins = [];

    const points = refuges.map((refuge) => {
      const { x, y } = map.project(refuge.position, zoom);
      return { x, y, refuge };
    });
    const groups = zoom >= MAX_ZOOM ? spreadPins(points, PIN_ROOM) : groupPins(points, PIN_ROOM);
    groups.forEach((group) => addPin(group, zoom));

    if (open) {
      const { refuge, popup } = open;
      const pin = pinOf(refuge);
      if (pin?.refuges.length === 1) {
        popup.setLatLng(pin.position);
      } else {
        popup.remove();
        if (focusInCard) pin?.button.focus({ preventScroll: true });
      }
    }
    markOpenPin();
    if (focused) pinOf(focused)?.button.focus({ preventScroll: true });

    zoomIn.setAttribute('aria-disabled', String(zoom >= map.getMaxZoom()));
    zoomOut.setAttribute('aria-disabled', String(zoom <= map.getMinZoom()));
  };

  map.on('popupclose', () => {
    open = undefined;
    markOpenPin();
  });
  map.on('dragstart', () => {
    dragged = true;
  });
  map.on('zoomanim', () => {
    zoomAnimating = true;
  });
  map.on('zoomend', () => {
    zoomAnimating = false;
  });
  // Not on `zoomend`: a flight that the visitor interrupts ends without it.
  map.on('moveend', draw);

  zoomIn.addEventListener('click', () => map.zoomIn(1), { signal });
  zoomOut.addEventListener('click', () => map.zoomOut(1), { signal });
  frameAll.addEventListener(
    'click',
    () => {
      map.closePopup();
      showAll();
    },
    { signal }
  );

  canvas.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape') closeCard();
    },
    { signal }
  );

  // On the way down, before Leaflet sees them.
  canvas.addEventListener(
    'wheel',
    (event) => {
      if (!event.ctrlKey && !event.metaKey) event.stopImmediatePropagation();
    },
    { capture: true, passive: true, signal }
  );
  canvas.addEventListener(
    'pointerdown',
    ({ pointerType }) => {
      dragged = false;
      if (pointerType === 'mouse') map.dragging.enable();
      else map.dragging.disable();
    },
    { capture: true, signal }
  );

  showAll({ animate: false });
  draw();

  return () => {
    controller.abort();
    map.off('moveend', draw);
    // Stops a flight to a group. `map.stop()` would start another animation.
    map.setView(map.getCenter(), map.getZoom(), { animate: false });
    // An animated zoom cannot be stopped, and it fails if it ends on a removed map.
    if (zoomAnimating) map.once('moveend', () => map.remove());
    else map.remove();
  };
}
