import Fastify from 'fastify';
import cors from '@fastify/cors';
const app = Fastify();
await app.register(cors, { origin: true });
app.post('/log', (r) => (console.log(r.body), 'ok'));
app.listen({ port: 8100, host: '127.0.0.1' });
