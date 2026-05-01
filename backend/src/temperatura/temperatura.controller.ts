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

@Get('celsius-para-kelvin/:valor')
getCelsiusParaKelvin(@Param('valor', ParseFloatPipe) valor: number) {
  return {
    resultado: this.service.celsiusParaKelvin(valor),
    unidade: 'K',
  };
}

@Get('fahrenheit-para-celsius/:valor')
fahrenheitParaCelsius(@Param('valor', ParseFloatPipe) valor: number) {
  return {
    resultado: this.service.fahrenheitParaCelsius(valor),
    unidade: '°C',
  };
}
}
