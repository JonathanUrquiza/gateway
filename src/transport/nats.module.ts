import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { enviromentVariables } from 'src/config/enviroments';
import { services } from 'src/config/services';

@Module({
    imports: [
        ClientsModule.register([
            {
                name: services.nats,
                transport: Transport.NATS,
                options: {
                    servers: enviromentVariables.server,
                },
            },
        ]),
    ],
    exports: [ClientsModule],
})
export class NatsModule {}