import { Controller, Get, Param, ParseFloatPipe } from '@nestjs/common';
import { ConversorService } from '../conversor/conversor.service';

@Controller('area')
export class AreaController {
  constructor(private readonly service: ConversorService) {}

  @Get('metros-quadrados-para-km-quadrados/:valor')
  getKmQuadrados(@Param('valor', ParseFloatPipe) valor: number) {
    return {
      resultado: this.service.metrosQuadradosParaKmQuadrados(valor),
      unidade: 'km²',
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
