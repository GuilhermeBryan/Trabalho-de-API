-- CreateTable
CREATE TABLE "emprestimo" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "autor" TEXT NOT NULL,
    "data_emp" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "devolucao" DATETIME NOT NULL,
    "usuario" TEXT NOT NULL
);
