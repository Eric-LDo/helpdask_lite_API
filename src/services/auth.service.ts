import { createHash, randomUUID } from "node:crypto"
import { SignJWT, jwtVerify } from "jose";
import argon2 from "argon2"

import { prisma } from "../plugins/prisma";

const accessSecret = new TextEncoder().encode(
    process.env.ACCESS_TOKEN_SECRET!
)

const refreshSecret = new TextEncoder().encode(
    process.env.REFRESH_TOKEN_SECRET!
)

const hashToken = (token: string) =>
    createHash("sha256").update(token).digest("hex");

async function createTokens(user:{
    id:string,
    role:string
}) {
    const jti = randomUUID()
    
    const accessToken = await new SignJWT({
        role: user.role,
    })
        .setProtectedHeader({alg: "HS256"})
        .setSubject(user.id)
        .setIssuer("helpdesk-api")
        .setAudience("helpdesk-frontend")
        .setExpirationTime("15m")
        .sign(accessSecret);
    
    const refreshToken =await new SignJWT({})
        .setProtectedHeader({alg:"HS256"})
        .setSubject(user.id)
        .setJti(jti)
        .setIssuer("helpdesk-api")
        .setAudience("helpdesk-refresh")
        .setExpirationTime("7d")
        .sign(refreshSecret);
    
    await prisma.refreshSession.create({
        data: {
            jti,
            tokenHash: hashToken(refreshToken),
            userId: user.id,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
    })

    return { accessToken, refreshToken };

}

export async function register(data:{
    name: string;
    email: string;
    password: string;
}) {
    
}
