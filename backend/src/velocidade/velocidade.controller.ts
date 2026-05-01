import { Controller, Get, Param, ParseFloatPipe } from '@nestjs/common';
import { ConversorService } from '../conversor/conversor.service';

@Controller('velocidade')
export class VelocidadeController {
  constructor(private readonly service: ConversorService) {}

 @Get('kmh-para-ms/:valor')
kmhParaMs(@Param('valor', ParseFloatPipe) valor: number) {
  return {
    resultado: this.service.kmhParaMs(valor),
    unidade: 'm/s',
  };
}

@Get('kmh-para-mph/:valor')
kmhparamh(@Param('valor', ParseFloatPipe) valor: number) {
  return {
    resultado: this.service.kmhparamh(valor),
    unidade: 'mph',
  };
}

@Get('nos-para-kmh/:valor')
nosparaKmh(@Param('valor', ParseFloatPipe) valor: number) {
  return {
    resultado: this.service.nosparaKmh(valor),
    unidade: 'km/h',
  };
}
}

