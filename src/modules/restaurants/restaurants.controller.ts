import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'; // 🚀 Asegura usar JwtAuthGuard

@ApiTags('Restaurants')
@Controller('restaurants')
@UseGuards(JwtAuthGuard, RolesGuard) // ✅ CAMBIADO: Todo el controlador usa ahora JwtAuthGuard de forma global
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {
    console.log('=== RestaurantsController inicializado ===');
  }

@Get()
  @UseGuards(JwtAuthGuard) // 🚀 Dejamos ÚNICAMENTE JwtAuthGuard (sin RolesGuard para el GET)
  @ApiOperation({ summary: 'Obtener todos los restaurantes (paginado)' })
  @ApiResponse({ status: 200, description: 'Lista de restaurantes' })
  async findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.restaurantsService.findAll(page, limit);
  }
  @Post()
  @Roles('admin', 'superadmin')
  @ApiOperation({ summary: 'Crear nuevo restaurante (solo admin)' })
  async create(@Body() createRestaurantDto: CreateRestaurantDto) {
    return this.restaurantsService.create(createRestaurantDto);
  }

  @Put(':id')
  @Roles('admin', 'superadmin')
  @ApiOperation({ summary: 'Actualizar restaurante (solo admin)' })
  @ApiResponse({ status: 200, description: 'Restaurante actualizado' })
  async update(
    @Param('id') id: string,
    @Body() updateRestaurantDto: UpdateRestaurantDto,
  ) {
    return this.restaurantsService.update(id, updateRestaurantDto);
  }

  @Put('my-restaurant/update')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Actualizar el restaurante del usuario autenticado (owner)' })
  @ApiResponse({ status: 200, description: 'Restaurante actualizado' })
  async updateMyRestaurant(
    @Body() updateRestaurantDto: UpdateRestaurantDto,
    @Request() req: any,
  ) {
    const userId = req.user.id;
    return this.restaurantsService.updateByUserId(userId, updateRestaurantDto);
  }

  @Delete(':id')
  @Roles('admin', 'superadmin')
  @ApiOperation({ summary: 'Eliminar restaurante (solo admin)' })
  @ApiResponse({ status: 200, description: 'Restaurante eliminado' })
  async remove(@Param('id') id: string) {
    return this.restaurantsService.remove(id);
  }

  @Post('claim-code')
  @UseGuards(JwtAuthGuard) // 🔒 El dueño tiene que haber iniciado sesión para saber su user_id
  @ApiOperation({ summary: 'Reclamar y activar un restaurante mediante código PRC' })
  async claimRestaurantByCode(
    @Body('code') code: string,
    @Request() req: any // Obtenemos el usuario del token
  ) {
    const userId = req.user.id; // ID del usuario autenticado en Supabase
    return this.restaurantsService.claimByCode(code, userId);
  }

  @Get('my-restaurant')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Obtener el restaurante del usuario autenticado' })
  async getMyRestaurant(@Request() req: any) {
    const userId = req.user.id;
    return this.restaurantsService.getRestaurantByUserId(userId);
  }
}
