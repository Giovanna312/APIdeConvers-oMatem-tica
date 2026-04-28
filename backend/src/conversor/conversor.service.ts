import { Injectable } from '@nestjs/common';

@Injectable()
export class ConversorService {
    metrosParaKm(valor: number){
        return Math.round(valor / 1000);
    }
    metrosParaMi(valor: number) {
        return Math.round(valor / 1609.34);
    }
    metrosParaPe(valor: number) {
        return Math.round(valor / 0.3048);
    }
}