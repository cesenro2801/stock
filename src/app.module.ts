import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './product/product.module';
import { MarcaModule } from './marca/marca.module';
import { CategoriaModule } from './categoria/categoria.module';
import { MovimientosModule } from './movimientos/movimientos.module';
import { ProductosController } from './productos/productos.controller';
import { MovimientoService } from './movimiento/movimiento.service';

@Module({
  imports: [ProductModule, MarcaModule, CategoriaModule, MovimientosModule],
  controllers: [AppController, ProductosController],
  providers: [AppService, MovimientoService],
})
export class AppModule {}
