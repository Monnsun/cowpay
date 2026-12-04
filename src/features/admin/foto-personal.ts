export const LIMITE_FOTO_PERSONAL_KB = 128;
export const FORMATO_FOTO_PERSONAL = "image/jpeg,image/png,image/webp";

export async function prepararFotoPersonal(archivo: File) {
  if (!FORMATO_FOTO_PERSONAL.split(",").includes(archivo.type) || archivo.size === 0) {
    throw new Error("Elige una imagen JPG, PNG o WebP.");
  }

  const limite = LIMITE_FOTO_PERSONAL_KB * 1024;
  if (archivo.size <= limite) return archivo;

  // El navegador comprime solo los archivos que exceden el límite, probando tamaños menores en WebP.
  const imagen = await createImageBitmap(archivo);
  try {
    const lienzo = document.createElement("canvas");
    const contexto = lienzo.getContext("2d");
    if (!contexto) throw new Error("No se pudo preparar la imagen.");

    const ladoMayor = Math.max(imagen.width, imagen.height);
    for (const lado of [512, 384, 256]) {
      const escala = Math.min(1, lado / ladoMayor);
      lienzo.width = Math.max(1, Math.round(imagen.width * escala));
      lienzo.height = Math.max(1, Math.round(imagen.height * escala));
      contexto.drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
      const foto = await new Promise<Blob | null>((resolver) => lienzo.toBlob(resolver, "image/webp", 0.8));

      if (foto?.size && foto.size <= limite && foto.type === "image/webp") {
        return new File([foto], "foto.webp", { type: foto.type });
      }
    }
  } finally {
    imagen.close();
  }

  throw new Error("No se pudo reducir la imagen.");
}
