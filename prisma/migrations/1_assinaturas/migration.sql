-- CreateEnum
CREATE TYPE "PlanoAssinatura" AS ENUM ('DUPLA', 'FAMILIA', 'GRANDE');

-- CreateTable
CREATE TABLE "Assinatura" (
    "id" TEXT NOT NULL,
    "familiaId" TEXT NOT NULL,
    "responsavelId" TEXT,
    "plano" "PlanoAssinatura" NOT NULL,
    "status" VARCHAR(30) NOT NULL,
    "stripeClienteId" VARCHAR(100) NOT NULL,
    "stripeAssinaturaId" VARCHAR(100) NOT NULL,
    "periodoFimEm" TIMESTAMP(3),
    "cancelaEm" TIMESTAMP(3),
    "eventoEm" TIMESTAMP(3) NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Assinatura_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Assinatura_familiaId_key" ON "Assinatura"("familiaId");

-- CreateIndex
CREATE UNIQUE INDEX "Assinatura_stripeAssinaturaId_key" ON "Assinatura"("stripeAssinaturaId");

-- CreateIndex
CREATE INDEX "Assinatura_responsavelId_idx" ON "Assinatura"("responsavelId");

-- AddForeignKey
ALTER TABLE "Assinatura" ADD CONSTRAINT "Assinatura_familiaId_fkey" FOREIGN KEY ("familiaId") REFERENCES "Familia"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Assinatura" ADD CONSTRAINT "Assinatura_responsavelId_fkey" FOREIGN KEY ("responsavelId") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

