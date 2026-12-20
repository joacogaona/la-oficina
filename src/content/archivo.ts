import azul from "../assets/azul.jpg";
import rojo from "../assets/rojo.jpg";
import negro from "../assets/negro.jpg";

// Frases impresas y numeración de los sobres. El título y el objeto se descubren en papel.
export const sobreDePortada = {
  numero: "003", color: "negro", foto: negro,
  frase: "El silencio caía como un manto por encima de todo.",
  alt: "El sobre negro con la estampilla de la lechuza frente a las montañas.",
};

export const archivo = [
  {
    numero: "001", color: "azul", foto: azul,
    frase: "Siempre que me tomo un colectivo vacío pido un deseo.",
    alt: "El sobre del primer cuento en un colectivo de noche.",
  },
  {
    numero: "002", color: "rojo", foto: rojo,
    frase: "Los sándwiches de milanesa más grandes y cargados del barrio.",
    alt: "El sobre rojo y su sello de lacre entre las mesas de un bar.",
  },
  sobreDePortada,
];
