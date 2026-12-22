import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: (origin: string, callback: (arg0: Error | null, arg1: boolean) => void) => {
      const allowed =
        !origin ||
        origin === 'http://localhost:5173' ||
        /^https:\/\/it-helpdesk-asset-management-system(-[a-z0-9]+)?\.vercel\.app$/.test(
          origin,
        )

      callback(allowed ? null : new Error('Not allowed by CORS'), allowed)
    },
    credentials: true,
  })

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
