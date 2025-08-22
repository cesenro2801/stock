import { IsInt, IsNotEmpty, IsString, IsDate } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMovimientoDto {
  @IsInt()
  @IsNotEmpty()
  id_producto: number; // FK

  @IsString()
  @IsNotEmpty()
  motivo: string;

  @IsInt()
  @IsNotEmpty()
  cantidad: number;

  @IsDate()
  @Type(() => Date)
  fecha: Date;
}