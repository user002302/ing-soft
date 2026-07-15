// Resuelve automáticamente una imagen para un producto si existe un archivo
// en src/assets/products/ cuyo nombre (sin extensión) sea igual al product.id.
// Para agregar la foto real de un producto, basta con guardar el archivo ahí
// como <product-id>.png (o .jpg/.jpeg/.webp) — no se necesita tocar código.
const modules = import.meta.glob("../assets/products/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const IMAGE_BY_ID: Record<string, string> = {};
for (const [path, src] of Object.entries(modules)) {
  const fileName = path.split("/").pop() ?? "";
  const id = fileName.replace(/\.(png|jpe?g|webp)$/i, "");
  IMAGE_BY_ID[id] = src;
}

export function getAutoImage(productId: string): string | undefined {
  return IMAGE_BY_ID[productId];
}
