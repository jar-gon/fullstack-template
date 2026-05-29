import { NestFactory } from '@nestjs/core';
import { AppModule } from 'src/app.module';
import { Role } from 'src/common/interfaces/common.interface';
import { UserService } from 'src/user/user.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const userService = app.get(UserService);

  try {
    await userService.findOneByName('admin');
    console.info('Admin user already exists');
  } catch {
    await userService.create({ account: 'admin', password: '123456', role: Role.ADMIN });
    console.info('Admin user created: admin / 123456');
  } finally {
    await app.close();
  }
}

void bootstrap();
