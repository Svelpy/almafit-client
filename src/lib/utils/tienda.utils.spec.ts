import { describe, expect, it } from 'vitest';
import type { CestaItem, TiendaProductoDetalle, TiendaSeccion } from '#lib/interfaces/index.ts';
import { formatCurrency } from './format';
import {
	agregarACesta,
	cambiarCantidadCesta,
	CESTA_MAX_CANTIDAD,
	compartirEnlaces,
	contarFiltros,
	filtrosToQuery,
	filtrosToSearchParams,
	horarioOrdenado,
	imagenOg,
	imagenUrl,
	mensajeConsultaTalla,
	mensajeMantenimiento,
	mensajePedido,
	paginaParam,
	parseFiltros,
	parseSlugId,
	politicaEnvios,
	productoUrlCompartir,
	redSocialNombre,
	sincronizarCesta,
	slugIdParam,
	totalCesta,
	ubicarCategoria,
	whatsappUrl
} from './tienda.utils';

const ID = '22222222-2222-4222-8222-222222222222';
const COLOR = '66666666-6666-4666-8666-666666666666';
const TALLA = '77777777-7777-4777-8777-777777777777';

const item = (overrides: Partial<CestaItem> = {}): CestaItem => ({
	sku_id: 'sku-1',
	producto_id: ID,
	slug: 'kefir-de-leche',
	nombre: 'Kéfir de leche',
	color: 'Frutilla',
	color_id: COLOR,
	talla: '500 ml',
	precio: 19.95,
	precio_normal: 29.95,
	imagen: null,
	cantidad: 1,
	...overrides
});

describe('URLs con slug', () => {
	it('arma y separa {slug}-p{id} y {slug}-l{id}', () => {
		const param = slugIdParam({ slug: 'kefir-de-leche', id: ID }, 'p');
		expect(param).toBe(`kefir-de-leche-p${ID}`);
		expect(parseSlugId(param, 'p')).toEqual({ slug: 'kefir-de-leche', id: ID });
		expect(parseSlugId(`leche-frutales-l${ID}`, 'l')).toEqual({ slug: 'leche-frutales', id: ID });
	});

	it('rechaza otro tipo o un id inválido', () => {
		expect(parseSlugId(`kefir-p${ID}`, 'l')).toBeNull();
		expect(parseSlugId('kefir-p123', 'p')).toBeNull();
		expect(parseSlugId(`-p${ID}`, 'p')).toBeNull();
	});
});

describe('ubicarCategoria', () => {
	const navegacion: TiendaSeccion[] = [
		{
			id: 's1',
			nombre: 'Kéfir de leche',
			slug: 'leche',
			categorias: {
				total: 1,
				data: [
					{
						data: { id: 'c1', nombre: 'Frutales', slug: 'leche-frutales' },
						children: [
							{
								data: { id: 'c2', nombre: 'Tropicales', slug: 'leche-frutales-tropicales' },
								children: []
							}
						]
					}
				]
			}
		}
	];

	it('devuelve la sección y la ruta de ancestros', () => {
		const ubicacion = ubicarCategoria(navegacion, 'c2');
		expect(ubicacion?.seccion.slug).toBe('leche');
		expect(ubicacion?.ruta.map((c) => c.id)).toEqual(['c1', 'c2']);
	});

	it('null si no está visible', () => {
		expect(ubicarCategoria(navegacion, 'nope')).toBeNull();
	});
});

describe('filtros en la URL', () => {
	it('parsea y descarta valores inválidos', () => {
		const filtros = parseFiltros(
			new URLSearchParams(
				`orden=PRECIO_ASC&color=${COLOR}&color=malo&talla=${TALLA}&rebaja=1&min=10&max=-3`
			)
		);
		expect(filtros).toEqual({
			orden: 'PRECIO_ASC',
			colores: [COLOR],
			tallas: [TALLA],
			disponible: false,
			rebaja: true,
			min: 10,
			max: null
		});
		expect(contarFiltros(filtros)).toBe(4);
	});

	it('orden desconocido vuelve a NOVEDADES', () => {
		expect(parseFiltros(new URLSearchParams('orden=X')).orden).toBe('NOVEDADES');
	});

	it('escribe los filtros conservando q y quitando la página', () => {
		const filtros = parseFiltros(new URLSearchParams(`color=${COLOR}&disponible=1`));
		const params = filtrosToSearchParams(filtros, new URLSearchParams('q=kefir&page=3&min=5'));
		expect(params.toString()).toBe(`q=kefir&color=${COLOR}&disponible=1`);
	});

	it('convierte a la query de la API', () => {
		const query = filtrosToQuery(parseFiltros(new URLSearchParams(`talla=${TALLA}&max=50`)));
		expect(query).toMatchObject({ talla_id: [TALLA], precio_max: 50, disponible: undefined });
	});

	it('paginaParam', () => {
		expect(paginaParam(new URLSearchParams('page=3'))).toBe(3);
		expect(paginaParam(new URLSearchParams('page=abc'))).toBe(1);
		expect(paginaParam(new URLSearchParams())).toBe(1);
	});
});

describe('imagenUrl', () => {
	it('agrega transformación a Cloudinary', () => {
		expect(imagenUrl('https://res.cloudinary.com/demo/image/upload/v1/a.jpg', 400)).toBe(
			'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_400/v1/a.jpg'
		);
	});

	it('no toca URLs transformadas ni de otros dominios', () => {
		const transformada = 'https://res.cloudinary.com/demo/image/upload/w_100/a.jpg';
		expect(imagenUrl(transformada, 400)).toBe(transformada);
		expect(imagenUrl('https://cdn.test/a.jpg', 400)).toBe('https://cdn.test/a.jpg');
		expect(imagenUrl(null, 400)).toBeNull();
	});
});

describe('imagenOg', () => {
	it('adapta Cloudinary a 1200×630 en JPG', () => {
		expect(imagenOg('https://res.cloudinary.com/demo/image/upload/v1/a.png')).toEqual({
			url: 'https://res.cloudinary.com/demo/image/upload/f_jpg,q_auto,c_pad,b_auto,w_1200,h_630/v1/a.png',
			width: 1200,
			height: 630
		});
	});

	it('sin medidas si no es de Cloudinary o ya está transformada', () => {
		const transformada = 'https://res.cloudinary.com/demo/image/upload/w_100/a.jpg';
		expect(imagenOg(transformada)).toEqual({ url: transformada });
		expect(imagenOg('https://cdn.test/a.jpg')).toEqual({ url: 'https://cdn.test/a.jpg' });
		expect(imagenOg(undefined)).toBeNull();
	});
});

describe('compartir', () => {
	it('productoUrlCompartir arma la URL canónica y solo conserva el color', () => {
		const producto = { slug: 'kefir-de-leche', id: ID };
		expect(productoUrlCompartir('https://tienda.test', producto)).toBe(
			`https://tienda.test/kefir-de-leche-p${ID}`
		);
		expect(productoUrlCompartir('https://tienda.test', producto, COLOR)).toBe(
			`https://tienda.test/kefir-de-leche-p${ID}?color=${COLOR}`
		);
	});

	it('compartirEnlaces codifica texto y URL', () => {
		const url = `https://tienda.test/kefir-p${ID}?color=${COLOR}`;
		const enlaces = compartirEnlaces(url, 'Camisa & falda · Bs 10');
		expect(enlaces.whatsapp).toBe(
			`https://wa.me/?text=${encodeURIComponent(`Camisa & falda · Bs 10\n${url}`)}`
		);
		expect(enlaces.facebook).toBe(
			`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
		);
		expect(new URL(enlaces.x).searchParams.get('text')).toBe('Camisa & falda · Bs 10');
		expect(new URL(enlaces.x).searchParams.get('url')).toBe(url);
		expect(new URL(enlaces.telegram).searchParams.get('url')).toBe(url);
	});
});

describe('cesta', () => {
	it('agrega, suma por SKU y respeta el tope', () => {
		let items = agregarACesta([], item());
		items = agregarACesta(items, item({ cantidad: 2 }));
		expect(items).toHaveLength(1);
		expect(items[0].cantidad).toBe(3);

		items = agregarACesta(items, item({ cantidad: 50 }));
		expect(items[0].cantidad).toBe(CESTA_MAX_CANTIDAD);
	});

	it('cambiar a 0 quita la línea', () => {
		const items = cambiarCantidadCesta([item(), item({ sku_id: 'sku-2' })], 'sku-1', 0);
		expect(items.map((i) => i.sku_id)).toEqual(['sku-2']);
	});

	it('el total redondea e ignora agotados', () => {
		expect(
			totalCesta([item({ cantidad: 3 }), item({ sku_id: 'x', precio: 10, agotado: true })])
		).toBe(59.85);
	});

	it('sincroniza precio y disponibilidad con la ficha', () => {
		const producto = {
			id: ID,
			slug: 'kefir-de-leche',
			nombre: 'Kéfir de leche',
			colores: [
				{
					skus: [
						{
							id: 'sku-1',
							precio_vigente: 15,
							precio_normal: 29.95,
							disponible: false
						}
					]
				}
			]
		} as unknown as TiendaProductoDetalle;

		const original = [item(), item({ sku_id: 'otro', producto_id: 'otro' })];
		const actualizados = sincronizarCesta(original, producto);
		expect(actualizados[0]).toMatchObject({ precio: 15, agotado: true });
		expect(actualizados[1]).toBe(original[1]);
		expect(sincronizarCesta(actualizados, producto)).toBe(actualizados);
	});
});

describe('politicaEnvios', () => {
	it('usa la ciudad de la tienda', () => {
		const { envios } = politicaEnvios(' Santa Cruz ');
		expect(envios).toContain('Dentro de Santa Cruz va con una app de delivery');
		expect(envios).toContain('cadena de frío');
	});

	it('sin ciudad configurada sigue siendo legible', () => {
		const { envios } = politicaEnvios(null);
		expect(envios).toContain('Dentro de nuestra ciudad va');
	});
});

describe('footer', () => {
	it('ordena el horario de lunes a domingo aunque la API lo mande desordenado', () => {
		const horario = horarioOrdenado({
			lunes: '09:00-18:00',
			jueves: '09:00-18:00',
			sábado: '10:00-14:00',
			miércoles: '09:00-18:00',
			feriados: 'Cerrado'
		});
		expect(horario.map((d) => d.label)).toEqual([
			'Lunes',
			'Miércoles',
			'Jueves',
			'Sábado',
			'Feriados'
		]);
		expect(horario[3]).toEqual({ dia: 'sábado', label: 'Sábado', horas: '10:00-14:00' });
		expect(horarioOrdenado(null)).toEqual([]);
	});

	it('muestra el nombre propio de cada red', () => {
		expect(redSocialNombre('tiktok')).toBe('TikTok');
		expect(redSocialNombre('youtube')).toBe('YouTube');
		expect(redSocialNombre('threads')).toBe('Threads');
	});
});

describe('WhatsApp', () => {
	it('whatsappUrl deja solo dígitos', () => {
		expect(whatsappUrl('+591 712-34567', 'hola mundo')).toBe(
			'https://wa.me/59171234567?text=hola%20mundo'
		);
		expect(whatsappUrl(null)).toBeNull();
		expect(whatsappUrl('---')).toBeNull();
	});

	it('mensajePedido lista productos, enlaces y total', () => {
		const mensaje = mensajePedido(
			[item({ cantidad: 2 }), item({ sku_id: 'x', nombre: 'Agotado', agotado: true })],
			{ tienda: 'Almafit', origin: 'https://tienda.test', nombre: ' Ana ', nota: '' }
		);
		expect(mensaje).toContain('¡Hola, Almafit!');
		expect(mensaje).toContain('1. *Kéfir de leche*');
		expect(mensaje).toContain('Sabor: Frutilla · Tamaño: 500 ml');
		expect(mensaje).toContain(`https://tienda.test/kefir-de-leche-p${ID}`);
		expect(mensaje).toContain(`*Total: ${formatCurrency(39.9)}* (2 unidades)`);
		expect(mensaje).toContain('Nombre: Ana');
		expect(mensaje).not.toContain('Agotado');
		expect(mensaje).not.toContain('Nota:');
	});

	it('mensajePedido termina con el enlace de caja solo en su línea', () => {
		const SKU_A = '11111111-1111-4111-8111-111111111111';
		const SKU_B = '33333333-3333-4333-8333-333333333333';
		const mensaje = mensajePedido(
			[
				item({ sku_id: SKU_A, cantidad: 2 }),
				item({ sku_id: SKU_B, cantidad: 1 }),
				item({ sku_id: 'agotado', agotado: true })
			],
			{
				tienda: 'Tienda Moda',
				origin: 'https://tienda.test',
				cajaUrl: 'https://almafit.svelpy.com'
			}
		);
		const enlace = `https://almafit.svelpy.com/panel/ventas?items=${SKU_A}:2,${SKU_B}:1`;
		expect(mensaje.endsWith(`\n\nPedido para caja 👇\n${enlace}`)).toBe(true);
		// Después del total
		expect(mensaje.indexOf('*Total:')).toBeLessThan(mensaje.indexOf('Pedido para caja'));
		// Sobrevive a la codificación del enlace wa.me
		const url = whatsappUrl('+591 712-34567', mensaje);
		expect(decodeURIComponent(url?.split('?text=')[1] ?? '')).toBe(mensaje);
	});

	it('mensajePedido sin cajaUrl no agrega el enlace de caja', () => {
		expect(
			mensajePedido([item()], { tienda: 'Tienda Moda', origin: 'https://tienda.test' })
		).not.toContain('Pedido para caja');
	});

	it('mensajeConsultaTalla incluye producto, enlace y solo la variante elegida', () => {
		const base = {
			tienda: 'Tienda Moda',
			producto: 'Kéfir de leche',
			url: 'https://tienda.test/v'
		};
		const completo = mensajeConsultaTalla({ ...base, color: 'Frutilla', talla: '1 L' });
		expect(completo).toContain('¡Hola, Tienda Moda!');
		expect(completo).toContain(
			'*Kéfir de leche*\nSabor: Frutilla · Tamaño: 1 L\nhttps://tienda.test/v'
		);

		expect(mensajeConsultaTalla({ ...base, color: 'Frutilla' })).not.toContain('Tamaño:');
		expect(mensajeConsultaTalla(base)).toContain('*Kéfir de leche*\nhttps://tienda.test/v');
	});

	it('mensajeMantenimiento va en voz del cliente y pide reactivar la tienda', () => {
		const mensaje = mensajeMantenimiento('Almafit');
		expect(mensaje).toContain('¡Hola, Almafit!');
		expect(mensaje).toContain('mantenimiento');
		expect(mensaje).toContain('reactivarla');
		// Se puede codificar en un enlace wa.me sin perder el texto
		const url = whatsappUrl('+591 712-34567', mensaje);
		expect(decodeURIComponent(url?.split('?text=')[1] ?? '')).toBe(mensaje);
	});
});
