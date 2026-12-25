import "reflect-metadata";
import { pathToFileURL } from "node:url";
import { Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import helmet from "helmet";
import { MeController } from "./controllers/me.controller.js";

@Module({ controllers: [MeController] })
class AppModule {}

export async function createApp() {
  const app = await NestFactory.create(AppModule, {
    logger: false,
    abortOnError: false,
  });
  app.use(helmet());
  return app;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is required");
  const app = await createApp();
  await app.listen(Number(process.env.PORT ?? 3000));
}
