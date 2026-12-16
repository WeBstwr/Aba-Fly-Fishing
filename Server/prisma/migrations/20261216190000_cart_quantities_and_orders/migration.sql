-- DropForeignKey
ALTER TABLE "cart_items_table" DROP CONSTRAINT "cart_items_table_userId_fkey";

-- AlterTable
ALTER TABLE "cart_items_table" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "itemId" TEXT NOT NULL,
ADD COLUMN     "price" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "quantity" INTEGER NOT NULL DEFAULT 1;

-- CreateTable
CREATE TABLE "orders_table" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "total" DOUBLE PRECISION NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "orders_table_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_items_table" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "itemId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "quantity" INTEGER NOT NULL,

    CONSTRAINT "order_items_table_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cart_items_table_userId_itemId_key" ON "cart_items_table"("userId", "itemId");

-- CreateIndex
CREATE UNIQUE INDEX "users_table_userName_key" ON "users_table"("userName");

-- AddForeignKey
ALTER TABLE "cart_items_table" ADD CONSTRAINT "cart_items_table_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users_table"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orders_table" ADD CONSTRAINT "orders_table_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users_table"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_items_table" ADD CONSTRAINT "order_items_table_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders_table"("id") ON DELETE CASCADE ON UPDATE CASCADE;

