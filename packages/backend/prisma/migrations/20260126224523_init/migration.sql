-- CreateTable
CREATE TABLE "sites" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "businessName" TEXT NOT NULL,
    "tagline" TEXT,
    "about" TEXT,
    "services" JSONB,
    "contactInfo" JSONB,
    "templateId" TEXT NOT NULL,
    "theme" JSONB,
    "folderPath" TEXT,
    "deploymentUrl" TEXT,
    "status" TEXT NOT NULL DEFAULT 'generated',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
