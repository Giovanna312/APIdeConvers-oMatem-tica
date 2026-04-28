import { Controller, Get, Param, ParseFloatPipe } from '@nestjs/common';
import { ConversorService } from '../conversor/conversor.service';

@Controller('temperatura')
export class TemperaturaController {
  constructor(private readonly service: ConversorService) {}

  @Get('celsius-para-fahrenheit/:valor')
  getCelsiusParaFahrenheit(@Param('valor', ParseFloatPipe) valor: number) {
    return {
      resultado: this.service.celsiusParaFahrenheit(valor),
      unidade: '°F',
    };
}
  @Get('metros-quadrados-para-acres/:valor')
  getAcres(@Param('valor', ParseFloatPipe) valor: number) {
    return {
      resultado: this.service.metrosQuadradosParaAcres(valor),
      unidade: 'acres',
    };
}
  @Get('metros-quadrados-para-pe/:valor')
  getPe(@Param('valor', ParseFloatPipe) valor: number) {
    return {
      resultado: this.service.metrosQuadradosParaPeQuadrados(valor),
      unidade: 'pe',
    };
}
} 
