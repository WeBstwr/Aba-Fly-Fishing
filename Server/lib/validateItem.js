const MAX_QUANTITY = 99;

const isText = (value) => typeof value === "string" && value.trim() !== "";

// Validates a fly sent by the client. Returns { item } or { error }.
export const parseItem = (body, { requireQuantity = false } = {}) => {
  const { itemId, name, image, description = "", price } = body || {};
  const quantity = body?.quantity === undefined ? 1 : Number(body.quantity);

  if (!isText(itemId) || !isText(name) || !isText(image)) {
    return { error: "itemId, name and image are required" };
  }
  if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
    return { error: "price must be a positive number" };
  }
  if (requireQuantity && body?.quantity === undefined) {
    return { error: "quantity is required" };
  }
  const quantityError = checkQuantity(quantity);
  if (quantityError) return { error: quantityError };

  return {
    item: {
      itemId: itemId.trim(),
      name: name.trim(),
      image,
      description: typeof description === "string" ? description : "",
      price,
      quantity,
    },
  };
};

export const checkQuantity = (quantity) => {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    return `quantity must be a whole number from 1 to ${MAX_QUANTITY}`;
  }
  return null;
};

export { MAX_QUANTITY };
