import { Controller, Get, Param, ParseFloatPipe } from '@nestjs/common';
import { ConversorService } from '../conversor/conversor.service';

@Controller('massa')
export class MassaController {
  constructor(private readonly service: ConversorService) {}

  @Get('quilos-para-gramas/:valor')
  getGramas(@Param('valor', ParseFloatPipe) valor: number) {
    return {
      resultado: this.service.quilosParaGramas(valor),
      unidade: 'g',
    };
}
  @Get('quilos-para-libras/:valor')
  getLibras(@Param('valor', ParseFloatPipe) valor: number) {
    return {
      resultado: this.service.quilosParaLibras(valor),
      unidade: 'lb',
    };
}
  @Get('quilos-para-oncas/:valor')
  getOncas(@Param('valor', ParseFloatPipe) valor: number) {
    return {
      resultado: this.service.quilosParaOncas(valor),
      unidade: 'oz',
    };
}
} 

