// export class UpdateMarcaDto{
//     readonly nombre?: string;
//     readonly pais?: string;
// }

import {PartialType} from '@nestjs/mapped-types';
import { CreateCategoriaDto } from './create-categoria.dto';

export class UpdateCategoriaDto extends PartialType(CreateCategoriaDto){}
