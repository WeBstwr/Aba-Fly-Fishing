import prisma from "../lib/prisma.js";
import { parseItem } from "../lib/validateItem.js";

const roundMoney = (value) => Math.round(value * 100) / 100;

// Places an order. With `items` in the body (the "Buy" button on a fly) it
// orders those flies; without it, it checks out the whole cart and empties it.
export const createOrder = async (req, res, next) => {
  const userId = req.user.id;
  const fromCart = !Array.isArray(req.body?.items);

  try {
    let items;
    if (fromCart) {
      items = await prisma.cartItem.findMany({ where: { userId } });
    } else {
      items = [];
      for (const raw of req.body.items) {
        const { item, error } = parseItem(raw);
        if (error) {
          return res.status(400).json({ success: false, message: error });
        }
        items.push(item);
      }
    }

    if (items.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "There is nothing to order" });
    }

    const total = roundMoney(
      items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    );

    const order = await prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          userId,
          total,
          items: {
            create: items.map(({ itemId, name, image, price, quantity }) => ({
              itemId,
              name,
              image,
              price,
              quantity,
            })),
          },
        },
        include: { items: true },
      });
      if (fromCart) {
        await tx.cartItem.deleteMany({ where: { userId } });
      }
      return created;
    });

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });
    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};
