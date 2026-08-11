

export interface Pais{
    nombre: string
    capital: string
    moneda: string
    ciudades: string[];
    datosGeograficos:{
        area: number
        poblacion: number
        densidad: number
    }
    datosEconomicos:{
        perCapita: string
        pib: string
        gini: number
    }
}