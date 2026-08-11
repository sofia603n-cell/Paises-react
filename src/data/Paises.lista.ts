import type { Pais } from "../interfaces/Pais.interface.js" 

export const paises: Pais[] = [
  {
    nombre: "Egipto",
    capital: "El Cairo",
    moneda: "EGP",
    ciudades: ["Alejandría", "Luxor", "Asuán", "Hurgada"],
    datosGeograficos: {
      area: 996603,
      poblacion: 120294627,
      densidad: 104.6
    },
    datosEconomicos: {
      perCapita: "13316 USD",
      pib: "429600000000 USD",
      gini: 0.315
    }
  },

{
    nombre: "Japón",
    capital: "Tokio",
    moneda: "JPY",
    ciudades: [
        "Osaka",
        "Kioto",
        "Nagoya",
        "Hiroshima"
    ],
    datosGeograficos: {
        area: 377975,
        poblacion: 123900000,
        densidad: 328
    },
    datosEconomicos: {
        perCapita: "54184 USD",
        pib: "4210000000000 USD",
        gini: 0.329
    }
},

{
    nombre: "Brasil",
    capital: "Brasilia",
    moneda: "BRL",
    ciudades: [
        "São Paulo",
        "Río de Janeiro",
        "Salvador",
        "Brasilia"
    ],
    datosGeograficos: {
        area: 8515767,
        poblacion: 211000000,
        densidad: 25
    },
    datosEconomicos: {
        perCapita: "11208 USD",
        pib: "2330000000000 USD",
        gini: 0.518
    }
}
]