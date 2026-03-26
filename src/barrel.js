// Mixed barrel: own export + re-export
import { HeavyService } from "./heavy.js";

export const createService = () => new HeavyService();

export { light } from "./light.js";
