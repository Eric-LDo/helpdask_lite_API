import { FastifyInstance } from "fastify";

import authRoutes from "./auth.routes.ts"
import userRoutes from "./users.routes.ts"
import ticketRoutes from "./ticket.routes.ts"


export default async function routes(app: FastifyInstance){
    app.register(authRoutes,{
        prefix: "/auth"
    })

    app.register(userRoutes,{
        prefix: "/auth"
    })

    app.register(ticketRoutes,{
        prefix: "/auth"
    })
}