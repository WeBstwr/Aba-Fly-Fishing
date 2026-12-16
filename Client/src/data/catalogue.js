import nymphsData from "./nymphsData.js";
import bassData from "./bassData.js";
import dryData from "./dryData.js";

// Every fly on sale, looked up by id. The cart and order screens use it to show
// the current picture for a fly, since image URLs change between builds.
const allFlies = [...nymphsData, ...bassData, ...dryData];

export const flyById = Object.fromEntries(allFlies.map((fly) => [fly.id, fly]));

export const imageFor = (item) => flyById[item.itemId]?.image ?? item.image;
