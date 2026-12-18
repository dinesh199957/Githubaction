/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
var pcf_tools_652ac3f36e1e4bca82eb3c1dc44e6fad;
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./dnlbslider/index.ts"
/*!*****************************!*\
  !*** ./dnlbslider/index.ts ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   dnlbslider: () => (/* binding */ dnlbslider)\n/* harmony export */ });\nclass dnlbslider {\n  /**\n   * Empty constructor.\n   */\n  constructor() {\n    // Empty\n  }\n  /**\n   * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.\n   * Data-set values are not initialized here, use updateView.\n   * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.\n   * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.\n   * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.\n   * @param container If a control is marked control-type='standard', it will receive an empty div element within which it can render its content.\n   */\n  init(context, notifyOutputChanged, state, container) {\n    // Add control initialization code\n    var _a, _b;\n    this.sliderNotifyOutputChange = notifyOutputChanged;\n    this.sliderContainer = container;\n    this.controlvalue = \"0\";\n    this.controlvalue = ((_b = (_a = context.parameters.dnlbslider) === null || _a === void 0 ? void 0 : _a.raw) === null || _b === void 0 ? void 0 : _b.toString()) || \"0\";\n    //Dom for range control\n    this.slidercontrol = document.createElement(\"input\");\n    this.slidercontrol.type = \"range\";\n    this.slidercontrol.min = \"0\";\n    this.slidercontrol.max = \"200\";\n    this.slidercontrol.style.width = \"85%\";\n    this.slidercontrol.value = this.controlvalue;\n    //css\n    this.sliderContainer.style.setProperty(\"width\", \"100%\", \"important\");\n    this.sliderContainer.style.setProperty(\"height\", \"auto\", \"important\");\n    this.sliderContainer.style.setProperty(\"min-height\", \"70px\", \"important\");\n    this.sliderContainer.style.setProperty(\"display\", \"block\", \"important\");\n    //Dom for label control\n    this.sliderlabel = document.createElement(\"label\");\n    this.sliderlabel.textContent = \"valuess :\".concat(this.slidercontrol.value);\n    this.sliderlabel.style.display = \"block\";\n    this.sliderlabel.style.textAlign = \"center\";\n    //include the controls into the container\n    this.sliderContainer.appendChild(this.slidercontrol);\n    this.sliderContainer.appendChild(this.sliderlabel);\n    this.slidercontrol.addEventListener(\"input\", event => {\n      var value = event.target.value;\n      this.controlvalue = value.toString();\n      this.sliderlabel.textContent = \"value : \".concat(value);\n      this.sliderNotifyOutputChange();\n    });\n  }\n  /**\n   * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.\n   * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions\n   */\n  updateView(context) {\n    var _a;\n    var newValue = (_a = context.parameters.dnlbslider) === null || _a === void 0 ? void 0 : _a.raw;\n    // 1. Normalize whatever comes in to a safe string format\n    var incomingValueStr = newValue !== null && newValue !== undefined ? newValue.toString() : \"0\";\n    // 2. A single, simple check to keep things in sync\n    if (this.controlvalue !== incomingValueStr) {\n      this.controlvalue = incomingValueStr;\n      this.slidercontrol.value = this.controlvalue;\n      this.sliderlabel.textContent = \"value : \".concat(this.controlvalue);\n    }\n  }\n  /**\n   * It is called by the framework prior to a control receiving new data.\n   * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as \"bound\" or \"output\"\n   */\n  getOutputs() {\n    var outputvalue = parseInt(this.controlvalue) || 0;\n    return {\n      dnlbslider: outputvalue\n    };\n  }\n  /**\n   * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.\n   * i.e. cancelling any pending remote calls, removing listeners, etc.\n   */\n  destroy() {\n    // Add code to cleanup control if necessary\n    this.sliderContainer.removeChild(this.slidercontrol);\n    this.sliderContainer.removeChild(this.sliderlabel);\n  }\n}\n\n//# sourceURL=webpack://pcf_tools_652ac3f36e1e4bca82eb3c1dc44e6fad/./dnlbslider/index.ts?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The require scope
/******/ 	const __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = {};
/******/ 	__webpack_modules__["./dnlbslider/index.ts"](0,__webpack_exports__,__webpack_require__);
/******/ 	pcf_tools_652ac3f36e1e4bca82eb3c1dc44e6fad = __webpack_exports__;
/******/ 	
/******/ })()
;
if (window.ComponentFramework && window.ComponentFramework.registerControl) {
	ComponentFramework.registerControl('dnlb.dnlbslider', pcf_tools_652ac3f36e1e4bca82eb3c1dc44e6fad.dnlbslider);
} else {
	var dnlb = dnlb || {};
	dnlb.dnlbslider = pcf_tools_652ac3f36e1e4bca82eb3c1dc44e6fad.dnlbslider;
	pcf_tools_652ac3f36e1e4bca82eb3c1dc44e6fad = undefined;
}