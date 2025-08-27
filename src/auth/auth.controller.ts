import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Inject } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { AuthGuard } from './auth.guard';
import { services } from 'src/config/services';
import { ClientProxy } from '@nestjs/microservices';

@Controller('auth')
export class AuthController {
  constructor(@Inject(services.nats) private readonly natsClient: ClientProxy, private readonly authService: AuthService) {}

  @Post()
  create(@Body() createAuthDto: CreateAuthDto) {
    return this.authService.create(createAuthDto);
  }

  @Get()
  findAll() {
    return this.authService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.authService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAuthDto: UpdateAuthDto) {
    return this.authService.update(+id, updateAuthDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.remove(+id);
  }

  @Post('login')
  login(@Body() loginUserDto: LoginUserDto) {
    return this.natsClient.send('auth.login', loginUserDto);
  }
  @Post('register')
  register(@Body() registerUserDto: RegisterUserDto) {
    return this.natsClient.send('auth.register', registerUserDto);
  }
  @UseGuards(AuthGuard)
  @Get('verify')
  verify() {
    return "...verify";
  }
}
/* Crear los metodos que necesito para la autenticacion, 
necesito validar que el token sea valido,
necesito que se emita un token de acceso y un token de refresh
necesito validar que el token de refresh sea valido
necesito que se emita un token de acceso y un token de refresh*/