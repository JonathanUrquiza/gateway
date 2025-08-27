import 'dotenv/config';
import { validateHeaderValue } from 'http';
import * as joi from 'joi';

interface Enviroment {
    PORT: number;
    GATEWAY_PORT: number;
    nats_server: string;
}

const enviromentSchema = joi.object({
    PORT: joi.number().required(),
    GATEWAY_PORT: joi.number().required(),
    nats_server: joi.string().required(),
});

const { error, value: enviroment } = enviromentSchema.validate({
    PORT: process.env.PORT,
    GATEWAY_PORT: process.env.GATEWAY_PORT,
    nats_server: process.env.nats_server,
});
if (error) {
    throw new Error(`Error al cargar las variables de entorno ${error.message}`);
}

const env: Enviroment = enviroment;
export const enviromentVariables = {
    port: env.PORT,
    gateway_port: env.GATEWAY_PORT,
    server: env.nats_server,
};