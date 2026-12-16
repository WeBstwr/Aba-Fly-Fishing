import prisma from "../lib/prisma.js";
import { parseItem, checkQuantity, MAX_QUANTITY } from "../lib/validateItem.js";

const listCart = (userId) =>
  prisma.cartItem.findMany({
    where: { userId },
    orderBy: { createdAt: "asc" },
  });

export const getCartItems = async (req, res, next) => {
  try {
    res.status(200).json({ success: true, data: await listCart(req.user.id) });
  } catch (error) {
    next(error);
  }
};

// Adds a fly to the cart, or raises its quantity if it is already there.
export const addItemToCart = async (req, res, next) => {
  const { item, error } = parseItem(req.body);
  if (error) return res.status(400).json({ success: false, message: error });

  const userId = req.user.id;
  try {
    const existing = await prisma.cartItem.findUnique({
      where: { userId_itemId: { userId, itemId: item.itemId } },
    });

    if (existing) {
      await prisma.cartItem.update({
        where: { id: existing.id },
        data: {
          quantity: Math.min(existing.quantity + item.quantity, MAX_QUANTITY),
          price: item.price,
        },
      });
    } else {
      await prisma.cartItem.create({ data: { ...item, userId } });
    }

    res.status(200).json({ success: true, data: await listCart(userId) });
  } catch (error) {
    next(error);
  }
};

export const updateCartItem = async (req, res, next) => {
  const quantity = Number(req.body?.quantity);
  const quantityError = checkQuantity(quantity);
  if (quantityError) {
    return res.status(400).json({ success: false, message: quantityError });
  }

  const userId = req.user.id;
  try {
    const { count } = await prisma.cartItem.updateMany({
      where: { userId, itemId: req.params.itemId },
      data: { quantity },
    });
    if (count === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found in cart" });
    }
    res.status(200).json({ success: true, data: await listCart(userId) });
  } catch (error) {
    next(error);
  }
};

export const removeItemFromCart = async (req, res, next) => {
  const userId = req.user.id;
  try {
    const { count } = await prisma.cartItem.deleteMany({
      where: { userId, itemId: req.params.itemId },
    });
    if (count === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found in cart" });
    }
    res.status(200).json({ success: true, data: await listCart(userId) });
  } catch (error) {
    next(error);
  }
};

export const clearCart = async (req, res, next) => {
  try {
    await prisma.cartItem.deleteMany({ where: { userId: req.user.id } });
    res.status(200).json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};
