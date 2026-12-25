<script lang="ts">
	import { LegalArticle, LegalContacto } from '#lib/components/features/legal/index.ts';
	import { TiendaSeo } from '#lib/components/features/tienda/index.ts';
	import { RECLAMO_HORAS } from '#lib/utils/index.ts';

	let { data } = $props();

	const tienda = $derived(data.tienda);
	const nombre = $derived(tienda.nombre_tienda);
	const ciudad = $derived(tienda.ciudad?.trim());
</script>

<TiendaSeo
	title="Términos y condiciones"
	tienda={nombre}
	description="Condiciones de uso del sitio web de {nombre} y de los pedidos enviados por WhatsApp."
/>

<LegalArticle title="Términos y condiciones" updatedAt="Diciembre de 2026">
	<p>
		Estos términos regulan el uso del sitio web de <strong>{nombre}</strong> (en adelante, "la Tienda")
		y de los pedidos que se envían desde él. Al navegar por el catálogo o enviar un pedido, usted acepta
		estas condiciones.
	</p>

	<h2>1. Quién es quién</h2>
	<p>
		<strong>Responsable comercial:</strong> los productos, precios, promociones, pagos, entregas,
		cambios y la relación con el cliente son responsabilidad exclusiva de {nombre}.
	</p>
	<LegalContacto {tienda} />
	<p>
		<strong>Proveedor tecnológico:</strong> SVELPY provee únicamente la infraestructura y el software
		del sitio. No vende productos, no recibe pagos, no realiza entregas ni interviene en la relación comercial
		entre la Tienda y sus clientes, por lo que no asume responsabilidad por ella.
	</p>

	<h2>2. Cómo funcionan los pedidos</h2>
	<ul>
		<li>
			El catálogo es informativo. Los productos que agrega a su pedido se guardan solo en su
			navegador.
		</li>
		<li>
			Al pulsar "Enviar pedido por WhatsApp" se abre una conversación con la Tienda con el detalle
			del pedido. Ese mensaje es una <strong>solicitud de pedido</strong>, no una compra confirmada.
		</li>
		<li>
			La Tienda le responderá para confirmar disponibilidad, precio final, forma de pago y entrega.
			El pedido queda confirmado solo cuando ambas partes lo acuerdan.
		</li>
	</ul>

	<h2>3. Precios, ofertas y disponibilidad</h2>
	<ul>
		<li>
			Los precios se expresan en bolivianos (Bs) y son los vigentes el día en que se consultan. Las
			ofertas tienen vigencia limitada.
		</li>
		<li>
			El stock mostrado es referencial y puede cambiar entre la consulta y la confirmación del
			pedido.
		</li>
		<li>
			Las imágenes son ilustrativas: el color de cada sabor y la presentación pueden verse distintos
			según la pantalla.
		</li>
		<li>
			Los ingredientes y las indicaciones de conservación de cada producto figuran en su ficha. Si
			tiene alergias o intolerancias (por ejemplo, a la lactosa o a la proteína de la leche),
			consulte a la Tienda antes de hacer su pedido.
		</li>
		<li>
			Si un precio o dato se publicó por error, la Tienda se lo informará antes de confirmar el
			pedido.
		</li>
	</ul>

	<!-- scroll-mt: el header fijo no debe tapar el título al llegar desde la ficha (#envios) -->
	<h2 id="envios" class="scroll-mt-32">4. Pagos y envíos</h2>
	<ul>
		<li>
			<strong>Pago:</strong> el pedido se paga por adelantado y se despacha cuando la Tienda confirma
			el pago. Los medios disponibles se informan por WhatsApp. Este sitio no procesa pagos ni guarda
			datos de tarjetas.
		</li>
		<li>
			<strong>Envíos dentro de {ciudad || 'la ciudad de la Tienda'}:</strong> se realizan con apps de
			delivery. La tarifa depende de la zona y se le comunica antes de despachar.
		</li>
		<li>
			<strong>Envíos a otros destinos:</strong> se coordinan con la Tienda y solo se despachan si el producto
			puede llegar sin cortar la cadena de frío. El cliente cubre el costo del transporte.
		</li>
		<li>
			<strong>Plazos:</strong> dependen del destino. La Tienda le indicará el tiempo estimado al confirmar
			el pedido.
		</li>
	</ul>

	<h2>5. Cambios y devoluciones</h2>
	<ul>
		<li>
			<strong>Alimento fresco:</strong> por tratarse de productos que necesitan refrigeración, una vez
			entregados no se aceptan cambios de sabor, tamaño o preferencia.
		</li>
		<li>
			<strong>Revisión:</strong> revise su pedido al recibirlo y manténgalo refrigerado según las indicaciones
			de conservación de su ficha.
		</li>
		<li>
			<strong>Fallas o errores:</strong> si un producto llega dañado, vencido o no corresponde a lo
			que pidió, avise con una foto dentro de las {RECLAMO_HORAS} horas siguientes a la entrega. La Tienda
			asume la reposición y su envío; si no hay reemplazo disponible, acordará con usted una solución.
		</li>
		<li>
			<strong>Reembolsos:</strong> no se devuelve dinero por cambios de sabor, tamaño o preferencia. Esto
			no limita los derechos que la ley reconoce al consumidor.
		</li>
	</ul>

	<h2>6. Uso del sitio y contenido</h2>
	<p>
		Las fotografías, textos y marcas del catálogo pertenecen a {nombre} o a sus respectivos titulares.
		No está permitido copiarlos con fines comerciales ni usar el sitio para actividades fraudulentas o
		que afecten su funcionamiento.
	</p>

	<h2>7. Cambios en estos términos</h2>
	<p>
		La Tienda puede actualizar estos términos. La versión vigente es la publicada en esta página,
		con su fecha de última actualización.
	</p>
</LegalArticle>
