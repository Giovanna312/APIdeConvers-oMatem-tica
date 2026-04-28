import { Injectable } from '@nestjs/common';

@Injectable()
export class ConversorService {
    metrosParaKm(valor: number) {
        return Math.round(valor / 1000);
    }
    metrosParaMi(valor: number) {
        return Math.round(valor / 1609.34);
    }
    metrosParaPe(valor: number) {
        return Math.round(valor / 0.3048);
    }
    quilosParaGramas(valor: number) {
        return Math.round(valor * 1000);
    }
    quilosParaLibras(valor: number) {
        return Math.round(valor * 2.20462);
    }
    quilosParaOncas(valor: number) {
        return Math.round(valor * 35.274);
    }
    metrosQuadradosParaKmQuadrados(valor: number) {
        return Math.round(valor / 1000000);
    }
    metrosQuadradosParaAcres(valor: number) {
        return Math.round(valor / 4046.856);
    }
    metrosQuadradosParaPeQuadrados(valor: number) {
        return Math.round(valor / 0.092903);
    }
    celsiusParaFahrenheit(valor: number) {
        return Math.round((valor * 9/5) + 32);
    }
    celsiusParaKelvin(valor: number) {
        return Math.round(valor + 273.15);
    }
    fahrenheitParaCelsius(valor: number) {
        return Math.round((valor - 32) * 5/9);
    }
    kmhParaMs(valor: number) {
        return Math.round(valor / 3.6);
    }
    kmhparamh(valor: number) {
        return Math.round(valor * 0.621371);
    }
    nosparaKmh(valor: number) {
        return Math.round(valor * 1.852);
    }
}