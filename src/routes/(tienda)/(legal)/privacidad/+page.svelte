<script lang="ts">
	import { LegalArticle, LegalContacto } from '#lib/components/features/legal/index.ts';
	import { TiendaSeo } from '#lib/components/features/tienda/index.ts';

	let { data } = $props();

	const tienda = $derived(data.tienda);
	const nombre = $derived(tienda.nombre_tienda);
</script>

<TiendaSeo
	title="Política de privacidad"
	tienda={nombre}
	description="Qué datos personales trata {nombre} y cómo puede ejercer sus derechos."
/>

<LegalArticle title="Política de privacidad" updatedAt="Diciembre de 2026">
	<p>
		En <strong>{nombre}</strong> pedimos solo los datos necesarios para atenderle. Aquí le contamos cuáles
		son, para qué sirven, con quién se comparten y cómo puede pedir que los corrijamos o eliminemos.
	</p>

	<h2>1. Quién cuida sus datos</h2>
	<p>
		<strong>Responsable:</strong>
		{nombre} decide cómo se usan los datos de sus clientes y responde por ellos. Puede escribirnos por
		cualquiera de estos medios:
	</p>
	<LegalContacto {tienda} />
	<p>
		<strong>Encargado técnico:</strong> SVELPY aloja y mantiene el sitio. Solo trata datos a nivel técnico
		para que el servicio funcione, y no los vende, cede ni utiliza para fines propios.
	</p>

	<h2>2. Qué datos recibimos</h2>
	<ul>
		<li>
			<strong>Al ver el catálogo:</strong> no hace falta crear una cuenta ni identificarse.
		</li>
		<li>
			<strong>Al armar su pedido:</strong> los productos elegidos se guardan en su propio navegador. La
			Tienda los conoce cuando usted envía el pedido.
		</li>
		<li>
			<strong>Al escribirnos por WhatsApp:</strong> recibimos su número, el contenido del mensaje (su
			consulta o el detalle del pedido) y, si los escribe, su nombre y una nota.
		</li>
		<li>
			<strong>Al coordinar la compra:</strong> podemos pedirle la dirección de entrega, los datos de quien
			recibe y el comprobante de pago. No necesitamos los datos de su tarjeta ni sus contraseñas: no los
			comparta.
		</li>
		<li>
			<strong>Datos técnicos:</strong> como en cualquier sitio web, los servidores reciben la dirección
			IP, el tipo de navegador, la fecha y las páginas solicitadas.
		</li>
	</ul>

	<h2>3. Para qué los usamos</h2>
	<ul>
		<li>Responder sus consultas, por ejemplo, sobre sabores, tamaños o disponibilidad.</li>
		<li>Confirmar, cobrar, registrar y entregar su pedido.</li>
		<li>Gestionar reclamos y reposiciones.</li>
		<li>Mantener el sitio seguro y en funcionamiento.</li>
		<li>
			Enviarle novedades u ofertas <strong>solo si usted lo autoriza</strong>. Puede pedir que
			dejemos de hacerlo en cualquier momento.
		</li>
	</ul>

	<h2>4. Con quién se comparten</h2>
	<p>No vendemos sus datos. Solo los reciben, en la medida necesaria:</p>
	<ul>
		<li>
			<strong>Quienes entregan su pedido:</strong> apps de delivery y empresas de transporte.
		</li>
		<li>
			<strong>Proveedores técnicos:</strong> los servicios que alojan el sitio y sus imágenes.
		</li>
		<li>
			<strong>WhatsApp:</strong> los mensajes pasan por su servicio, que tiene su propia política de privacidad.
		</li>
		<li><strong>Autoridades:</strong> cuando la ley lo exija.</li>
	</ul>

	<h2>5. Cuánto tiempo los conservamos</h2>
	<p>
		El tiempo necesario para atender su pedido, resolver reclamos y cumplir obligaciones legales. El
		pedido permanece en su navegador hasta que usted lo vacíe o borre los datos del sitio.
	</p>

	<h2>6. Sus derechos</h2>
	<p>
		Puede pedirnos una copia de sus datos, que los corrijamos o eliminemos, o que dejemos de
		enviarle publicidad. Escríbanos por los medios de contacto de la sección 1; es posible que le
		pidamos confirmar su identidad. Si la ley nos obliga a conservar algún dato, se lo informaremos.
	</p>

	<h2>7. Cambios en esta política</h2>
	<p>
		Si modificamos esta política, publicaremos la nueva versión en esta página con su fecha de
		actualización.
	</p>
</LegalArticle>
