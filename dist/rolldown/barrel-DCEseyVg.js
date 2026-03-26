//#region src/heavy.js
var HeavyService = class {
	run() {
		return "heavy";
	}
};
//#endregion
//#region src/light.js
function light() {
	return "light";
}
//#endregion
//#region src/barrel.js
global.foo ||= Symbol("foo");
const createService = () => new HeavyService();
//#endregion
export { light as n, createService as t };
