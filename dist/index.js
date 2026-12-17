(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("@angular/common"), require("@angular/core"), require("@angular/forms"), require("@ng-bootstrap/ng-bootstrap"), (function webpackLoadOptionalExternalModule() { try { return require("net"); } catch(e) {} }()), require("tabby-core"));
	else if(typeof define === 'function' && define.amd)
		define(["@angular/common", "@angular/core", "@angular/forms", "@ng-bootstrap/ng-bootstrap", "net", "tabby-core"], factory);
	else {
		var a = typeof exports === 'object' ? factory(require("@angular/common"), require("@angular/core"), require("@angular/forms"), require("@ng-bootstrap/ng-bootstrap"), (function webpackLoadOptionalExternalModule() { try { return require("net"); } catch(e) {} }()), require("tabby-core")) : factory(root["@angular/common"], root["@angular/core"], root["@angular/forms"], root["@ng-bootstrap/ng-bootstrap"], root["net"], root["tabby-core"]);
		for(var i in a) (typeof exports === 'object' ? exports : root)[i] = a[i];
	}
})(global, (__WEBPACK_EXTERNAL_MODULE__358__, __WEBPACK_EXTERNAL_MODULE__860__, __WEBPACK_EXTERNAL_MODULE__182__, __WEBPACK_EXTERNAL_MODULE__765__, __WEBPACK_EXTERNAL_MODULE__403__, __WEBPACK_EXTERNAL_MODULE__650__) => {
return /******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 358
/*!**********************************!*\
  !*** external "@angular/common" ***!
  \**********************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE__358__;

/***/ },

/***/ 860
/*!********************************!*\
  !*** external "@angular/core" ***!
  \********************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE__860__;

/***/ },

/***/ 182
/*!*********************************!*\
  !*** external "@angular/forms" ***!
  \*********************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE__182__;

/***/ },

/***/ 765
/*!*********************************************!*\
  !*** external "@ng-bootstrap/ng-bootstrap" ***!
  \*********************************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE__765__;

/***/ },

/***/ 403
/*!**********************!*\
  !*** external "net" ***!
  \**********************/
(module) {

if(typeof __WEBPACK_EXTERNAL_MODULE__403__ === 'undefined') { const e = new Error("Cannot find module 'net'"); e.code = 'MODULE_NOT_FOUND'; throw e; }

module.exports = __WEBPACK_EXTERNAL_MODULE__403__;

/***/ },

/***/ 650
/*!*****************************!*\
  !*** external "tabby-core" ***!
  \*****************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE__650__;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/concatenation wrap */
/******/ 	// wrap a concatenated module body as a lazy, memoized accessor; mod is
/******/ 	// set before the body runs so re-entrant calls (require cycles) observe
/******/ 	// the partial exports like Node.js
/******/ 	__webpack_require__.cw = (body) => {
/******/ 		var mod;
/******/ 		return () => {
/******/ 			if (body) {
/******/ 				var fn = body;
/******/ 				body = 0;
/******/ 				mod = { exports: {} };
/******/ 				fn.call(mod.exports, mod, mod.exports);
/******/ 			}
/******/ 			return mod.exports;
/******/ 		};
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
/*!***********************************!*\
  !*** ./src/index.ts + 28 modules ***!
  \***********************************/
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  ConnectionManagerService: () => (/* reexport */ ConnectionManagerService),
  "default": () => (/* binding */ src),
  normalizeTags: () => (/* reexport */ normalizeTags)
});

// MODULE: ./src/components/connectionPanel.component.scss
var components_connectionPanel_component_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {
const __WEBPACK_NAMESPACE_OBJECT__ = ":host{display:flex;flex:auto;flex-direction:column;height:100%;width:100%;min-width:0;overflow:hidden}.content{display:flex;flex-direction:column;height:100%;padding:1.5rem 2rem;overflow:hidden;width:100%;box-sizing:border-box}.header-section{flex-shrink:0;width:100%;margin-bottom:.5rem}.header-section .header-top{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;justify-content:space-between;margin-bottom:.75rem}.header-section .header-left{display:flex;align-items:center;gap:.5rem}.header-section .header-right{display:flex;flex-wrap:wrap;align-items:center;gap:4px}.header-section h3{font-size:1.5rem;font-weight:800;color:var(--bs-body-color);margin:0}.header-section .search-wrap{position:relative;display:flex;align-items:center}.header-section .search-clear{position:absolute;right:12px;background:none;border:none;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);cursor:pointer;font-size:12px;padding:4px}.header-section .search-clear:hover{color:var(--bs-body-color)}.header-section .form-control{border-radius:8px;padding:.75rem 1.25rem;transition:all .3s;background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);border-color:color-mix(in srgb, var(--bs-body-color) 45%, transparent);color:var(--bs-body-color)}.header-section .form-control:focus{border-color:var(--bs-primary);box-shadow:0 0 0 .2rem rgba(var(--bs-primary-rgb), 0.15)}.header-section .form-control::placeholder{color:color-mix(in srgb, var(--bs-body-color) 80%, transparent)}.back-btn{width:32px;height:32px;border:none;background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);border-radius:6px;color:var(--bs-body-color);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px}.back-btn:hover{background:color-mix(in srgb, var(--bs-body-color) 16%, transparent)}.view-btn{width:32px;height:32px;border:1px solid color-mix(in srgb, var(--bs-body-color) 45%, transparent);background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);border-radius:6px;color:var(--bs-body-color);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:13px;transition:all .15s}.view-btn.active{background:var(--bs-primary);border-color:var(--bs-primary);color:var(--theme-primary-fg, var(--bs-white))}.view-btn:not(.active):hover{background:color-mix(in srgb, var(--bs-body-color) 16%, transparent);border-color:rgba(var(--bs-primary-rgb), 0.45);color:var(--bs-primary)}.view-btn:focus-visible,.btn-new:focus-visible,.btn-dots:focus-visible,.back-btn:focus-visible{outline:2px solid var(--bs-primary);outline-offset:1px}.scroll-container{flex-grow:1;flex-shrink:1;overflow-y:auto;overflow-x:hidden;margin-top:1rem;padding-right:8px}.scroll-container::-webkit-scrollbar{width:6px}.scroll-container::-webkit-scrollbar-thumb{background:color-mix(in srgb, var(--bs-body-color) 35%, transparent);border-radius:10px}.group-title{position:sticky;top:0;z-index:5;display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;justify-content:space-between;font-size:1.2rem;font-weight:700;color:var(--bs-body-color);background:var(--bs-body-bg);padding-bottom:.5rem;border-bottom:2px solid color-mix(in srgb, var(--bs-body-color) 45%, transparent);margin-bottom:1rem}.btn-new{display:flex;align-items:center;gap:6px;padding:5px 12px;background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);border:1px solid color-mix(in srgb, var(--bs-body-color) 45%, transparent);border-radius:6px;font-size:.8rem;font-weight:650;color:var(--bs-body-color);cursor:pointer;transition:all .15s;white-space:nowrap;box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--bs-body-color) 4%, transparent)}.btn-new i{font-size:.75rem;color:inherit}.btn-new:hover{background:var(--bs-primary);border-color:var(--bs-primary);color:var(--theme-primary-fg, var(--bs-white));box-shadow:0 0 0 2px rgba(var(--bs-primary-rgb), 0.18)}.connection-group{display:grid;gap:12px;margin-bottom:2.5rem;grid-template-columns:repeat(auto-fill, minmax(min(280px, 100%), 1fr))}@media(max-width: 400px){.connection-group{grid-template-columns:1fr}}.connection-group--recent{max-height:90px;overflow:hidden}.card{position:relative;overflow:visible;z-index:1;height:90px;box-sizing:border-box;width:100%;border:1px solid color-mix(in srgb, var(--bs-body-color) 45%, transparent);border-radius:8px;background:color-mix(in srgb, var(--bs-body-color) 5%, var(--bs-body-bg));cursor:pointer;transition:background .15s,border-color .15s}.card:hover,.card.show{background-color:color-mix(in srgb, var(--bs-body-color) 12%, transparent);border-color:var(--bs-primary)}.card:focus-visible,.list-item:focus-visible{outline:2px solid var(--bs-primary);outline-offset:1px}.card:hover .btn-dots,.card.show .btn-dots{opacity:1}.card:has(.show){z-index:100}.card .card-body{padding:1rem .75rem;height:100%;display:flex;flex-direction:column;justify-content:space-between}.card .card-top{display:flex;align-items:center;gap:8px;min-width:0}.card .icon{width:1.25rem;height:1.25rem;display:inline-flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent)}.card h6{font-size:1.1rem;font-weight:600;margin:0;padding-right:28px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--bs-body-color)}.card .info-text p{font-size:.85rem;margin:0;color:var(--bs-body-color);opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.card .card-options{position:absolute;top:.4rem;right:.4rem;z-index:5}.list-group{display:flex;flex-direction:column;gap:2px;margin-bottom:2.5rem;border-radius:0;border:none}.list-item{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:8px;cursor:pointer;position:relative;transition:background .1s}.list-item:hover{background:color-mix(in srgb, var(--bs-body-color) 12%, transparent)}.list-item:hover .btn-dots{opacity:1}.list-item .icon{width:1.25rem;height:1.25rem;display:inline-flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent)}.list-item .list-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.list-item .list-title{font-size:1rem;font-weight:600;color:var(--bs-body-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.list-item .list-sub{font-size:.8rem;color:var(--bs-body-color);opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.list-item .card-options{position:relative;flex-shrink:0}.list-group-tag{display:inline-flex;align-items:center;margin-top:3px;font-size:.75rem;color:var(--bs-primary);opacity:.8;cursor:pointer}.list-group-tag:hover{opacity:1;text-decoration:underline}.btn-dots{width:28px;height:28px;border:1px solid color-mix(in srgb, var(--bs-body-color) 45%, transparent);background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);border-radius:5px;color:var(--bs-body-color);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:12px;opacity:1;transition:opacity .15s,background .15s,border-color .15s,color .15s}.btn-dots:hover,.btn-dots[aria-expanded=true]{background:color-mix(in srgb, var(--bs-body-color) 16%, transparent);border-color:rgba(var(--bs-primary-rgb), 0.55);color:var(--bs-primary);opacity:1 !important}::ng-deep .dropdown-menu{z-index:1050;box-shadow:0 5px 15px rgba(0,0,0,.2);border:none;min-width:120px}.cm-submenu-toggle{display:flex;align-items:center;width:100%;padding:var(--bs-dropdown-item-padding-y) var(--bs-dropdown-item-padding-x);border:0;background:rgba(0,0,0,0);color:var(--bs-dropdown-link-color);text-align:start;white-space:nowrap;cursor:pointer}.cm-submenu-toggle:hover,.cm-submenu-toggle[aria-expanded=true]{background:var(--bs-dropdown-link-hover-bg);color:var(--bs-dropdown-link-hover-color)}.cm-submenu-toggle:focus-visible{outline:2px solid var(--bs-primary);outline-offset:-2px}.cm-submenu-chevron{margin-left:auto;padding-left:12px;font-size:.7em}.cm-submenu{max-height:min(240px,40vh);overflow-y:auto;padding-left:12px;border-left:2px solid color-mix(in srgb, var(--bs-body-color) 20%, transparent);margin-left:12px}.cm-submenu .dropdown-item{display:flex;align-items:center;max-width:260px}.cm-submenu-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.cm-submenu-empty{padding:4px 12px;font-size:.85rem;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent)}.group-dot{display:inline-block;width:8px;height:8px;border-radius:50%;flex-shrink:0}.group-dot--inline{margin-right:6px;vertical-align:middle;position:relative;top:-1px}.cm-color-row{display:grid;grid-template-columns:repeat(5, 22px);gap:8px;padding:6px 12px 8px 26px}.cm-swatch{width:22px;height:22px;padding:0;border-radius:50%;border:2px solid rgba(0,0,0,0);display:inline-flex;align-items:center;justify-content:center;font-size:.6rem;color:var(--bs-body-bg);cursor:pointer;box-shadow:0 0 0 1px color-mix(in srgb, var(--bs-body-color) 30%, transparent);transition:box-shadow .15s}.cm-swatch:hover{box-shadow:0 0 0 2px color-mix(in srgb, var(--bs-body-color) 60%, transparent)}.cm-swatch--on{border-color:var(--bs-dropdown-bg, var(--bs-body-bg));box-shadow:0 0 0 2px var(--bs-body-color)}.cm-swatch:focus-visible{outline:2px solid var(--bs-primary);outline-offset:2px}.cm-swatch--none{background:rgba(0,0,0,0);color:color-mix(in srgb, var(--bs-body-color) 80%, transparent)}.empty-state{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3rem 1rem;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);text-align:center}.header-divider{width:1px;height:20px;background:color-mix(in srgb, var(--bs-body-color) 45%, transparent);margin:0 2px}.status-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;background:rgba(0,0,0,0)}.status-dot.status-online{background:var(--bs-success)}.status-dot.status-offline{background:var(--bs-danger)}.status-dot.status-checking{background:color-mix(in srgb, var(--bs-warning) 55%, var(--bs-body-color));animation:status-pulse 1s ease-in-out infinite}.card-status-dot{position:absolute;bottom:7px;left:9px}@keyframes status-pulse{0%,100%{opacity:1}50%{opacity:.3}}[draggable=true]{cursor:grab}[draggable=true]:active{cursor:grabbing}.card--dragging{opacity:.5}.card.drag-over,.list-item.drag-over{border-color:var(--bs-primary) !important;background:rgba(var(--bs-primary-rgb), 0.12) !important}.list-item.keyboard-selected{background:color-mix(in srgb, var(--bs-body-color) 12%, transparent);outline:1px solid var(--bs-primary);outline-offset:-1px}.connection-group--recent-list{max-height:90px;overflow:hidden;margin-bottom:1.5rem}.connection-group--recent.connection-group--expanded,.connection-group--recent-list.connection-group--expanded{max-height:none}.card--selectable{cursor:pointer !important;-webkit-user-select:none;user-select:none}.card--selected{border-color:var(--bs-primary) !important;background:rgba(var(--bs-primary-rgb), 0.15) !important}.list-item--selected{background:rgba(var(--bs-primary-rgb), 0.15) !important;outline:1px solid var(--bs-primary);outline-offset:-1px}.card--active{box-shadow:inset 3px 0 0 var(--bs-primary),0 0 0 1px rgba(var(--bs-primary-rgb), 0.25)}.list-item--active{box-shadow:inset 3px 0 0 var(--bs-primary)}.card--selected:hover,.list-item--selected:hover{background:rgba(var(--bs-primary-rgb), 0.22) !important}.host-context-menu{position:fixed;display:block;z-index:2000;min-width:190px;padding:6px 0;background:var(--bs-body-bg);color:var(--bs-body-color);border:1px solid color-mix(in srgb, var(--bs-body-color) 30%, transparent);border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,.35);user-select:none}.host-context-menu .dropdown-item{display:flex;align-items:center;width:100%;gap:2px;padding:7px 12px;border:0;background:rgba(0,0,0,0);color:inherit;text-align:left;font-size:.86rem}.host-context-menu .dropdown-item:hover{background:color-mix(in srgb, var(--bs-body-color) 12%, transparent)}.host-context-menu .dropdown-divider{height:1px;margin:5px 0;background:color-mix(in srgb, var(--bs-body-color) 20%, transparent)}.host-checkbox{position:absolute;top:6px;left:8px;z-index:10;cursor:pointer;margin:0}.host-checkbox input[type=checkbox]{width:16px;height:16px;cursor:pointer;accent-color:var(--bs-primary)}.list-checkbox{width:16px;height:16px;flex-shrink:0;cursor:pointer;accent-color:var(--bs-primary)}.selection-count{font-size:.85rem;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);align-self:center;white-space:nowrap}.multiexec-bar{flex-shrink:0;border-top:1px solid color-mix(in srgb, var(--bs-body-color) 20%, transparent);padding:10px 0 0 0;margin-top:4px}.multiexec-bar .multiexec-header{display:flex;align-items:center;font-size:.8rem;font-weight:700;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px}.multiexec-bar .multiexec-target-count{font-weight:400;text-transform:none;letter-spacing:0}.multiexec-bar .multiexec-targets{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}.multiexec-bar .multiexec-chip{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:100px;font-size:.78rem;font-weight:600;border:1px solid color-mix(in srgb, var(--bs-body-color) 45%, transparent);background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);color:var(--bs-body-color);cursor:pointer;transition:all .15s;-webkit-user-select:none;user-select:none;opacity:.85}.multiexec-bar .multiexec-chip i{font-size:.65rem}.multiexec-bar .multiexec-chip.active{border-color:var(--bs-primary);background:rgba(var(--bs-primary-rgb), 0.18);color:var(--bs-body-color)}.multiexec-bar .multiexec-chip:hover:not(.active){border-color:color-mix(in srgb, var(--bs-body-color) 70%, transparent);color:var(--bs-body-color);opacity:1}.multiexec-bar .multiexec-empty{font-size:.8rem;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);font-style:italic;padding:4px 0 8px}.multiexec-bar .multiexec-input-row{display:flex;gap:8px}.multiexec-bar .multiexec-input-row .form-control{font-size:.85rem;padding:6px 12px;background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);border-color:color-mix(in srgb, var(--bs-body-color) 45%, transparent);color:var(--bs-body-color);border-radius:6px}.multiexec-bar .multiexec-input-row .form-control:focus{border-color:var(--bs-primary);box-shadow:0 0 0 .15rem rgba(var(--bs-primary-rgb), 0.2)}.multiexec-bar .multiexec-input-row .form-control::placeholder{color:color-mix(in srgb, var(--bs-body-color) 80%, transparent)}.multiexec-bar .btn-send{flex-shrink:0;padding:6px 14px;background:var(--bs-primary);border:none;border-radius:6px;color:var(--theme-primary-fg, var(--bs-white));font-size:.82rem;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:5px;white-space:nowrap;transition:opacity .15s}.multiexec-bar .btn-send:hover:not(:disabled){opacity:.85}.multiexec-bar .btn-send:disabled{opacity:.4;cursor:default}.btn-new--primary{background:var(--bs-primary) !important;border-color:var(--bs-primary) !important;color:var(--theme-primary-fg, var(--bs-white)) !important}.btn-new--primary:hover{opacity:.85}.search-suggestions{position:absolute;top:calc(100% + 6px);left:0;right:0;z-index:1000;background:var(--bs-body-bg);border:1px solid color-mix(in srgb, var(--bs-body-color) 25%, transparent);border-radius:10px;box-shadow:0 8px 32px rgba(0,0,0,.35),0 2px 8px rgba(0,0,0,.2);overflow:hidden;will-change:opacity,transform;animation:suggestions-in .12s ease-out}.search-suggestions .suggestions-header{display:flex;align-items:center;gap:7px;padding:8px 12px 6px;font-size:.72rem;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);border-bottom:1px solid color-mix(in srgb, var(--bs-body-color) 15%, transparent)}.search-suggestions .suggestions-header .suggestions-trigger{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;background:var(--bs-primary);color:var(--theme-primary-fg, var(--bs-white));border-radius:3px;font-size:.7rem;font-weight:700;flex-shrink:0;line-height:1}.search-suggestions .suggestions-section-label{padding:6px 12px 2px;font-size:.63rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent)}.search-suggestions .suggestion-item{display:flex;align-items:center;gap:10px;padding:7px 12px;cursor:pointer;border-left:2px solid rgba(0,0,0,0);transition:background .1s,border-color .1s}.search-suggestions .suggestion-item:hover{background:color-mix(in srgb, var(--bs-body-color) 12%, transparent)}.search-suggestions .suggestion-item.active{background:rgba(var(--bs-primary-rgb), 0.1);border-left-color:var(--bs-primary)}.search-suggestions .suggestion-item.active .suggestion-label{color:var(--bs-primary)}.search-suggestions .suggestion-item .suggestion-icon{width:18px;text-align:center;flex-shrink:0;font-size:.78rem;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent)}.search-suggestions .suggestion-item .suggestion-body{flex:1;min-width:0;display:flex;align-items:baseline;gap:10px}.search-suggestions .suggestion-item .suggestion-label{font-family:\"Cascadia Code\",\"Fira Code\",\"Consolas\",monospace;font-size:.82rem;font-weight:600;color:var(--bs-body-color);white-space:nowrap;transition:color .1s}.search-suggestions .suggestion-item .suggestion-hint{font-size:.74rem;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.search-suggestions .suggestions-footer{display:flex;align-items:center;gap:5px;padding:5px 12px 6px;border-top:1px solid color-mix(in srgb, var(--bs-body-color) 15%, transparent);font-size:.67rem;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent)}.search-suggestions .suggestions-footer kbd{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:16px;padding:0 4px;background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);border:1px solid color-mix(in srgb, var(--bs-body-color) 30%, transparent);border-radius:3px;font-size:.64rem;font-family:inherit;color:var(--bs-body-color);line-height:1}.search-suggestions .suggestions-footer span{margin-right:6px}@keyframes suggestions-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}.home-compact .connection-group{display:grid;grid-template-columns:repeat(auto-fill, minmax(min(var(--home-card-width, 180px), 100%), 1fr));align-items:stretch;gap:8px}.home-compact .connection-group>.card{width:100%;min-width:0;max-width:100%;height:auto;min-height:76px}.home-compact .card .card-body{height:auto;padding:10px 12px 18px;gap:10px;min-width:0}.home-compact .card .card-top{padding-right:30px}.home-compact .card h6{padding-right:0;white-space:normal;overflow:visible;text-overflow:clip;overflow-wrap:anywhere;font-size:1rem}.home-compact .card .info-text p{white-space:normal;overflow:visible;text-overflow:clip;overflow-wrap:anywhere}.home-compact .connection-group--recent{max-height:none;overflow:visible}.connection-group>.card{height:auto;min-height:90px}.connection-group--recent{max-height:none;grid-template-rows:auto;grid-auto-rows:0;row-gap:0}.connection-group--recent.connection-group--expanded{grid-auto-rows:auto;row-gap:12px}.home-compact .connection-group--recent{grid-auto-rows:auto;row-gap:8px}.connection-group--recent-list{max-height:none}.host-tags{display:flex;flex-wrap:wrap;gap:4px;min-width:0}.card .host-tags{margin:6px 0 2px;padding-right:28px}.list-item .host-tags{margin-top:3px}.host-tag{display:inline-flex;align-items:center;gap:3px;max-width:100%;padding:0 6px;border-radius:100px;border:1px solid color-mix(in srgb, var(--bs-body-color) 35%, transparent);background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);color:color-mix(in srgb, var(--bs-body-color) 85%, transparent);font-size:.7rem;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.host-tag i{font-size:.6rem;opacity:.8}.host-tag--group{border-style:dashed;background:rgba(0,0,0,0)}.host-tag--match{border-color:var(--bs-primary);color:var(--bs-body-color);background:rgba(var(--bs-primary-rgb), 0.18)}.suggestion-count{margin-left:auto;font-size:.75rem;opacity:.7;white-space:nowrap}.card{--card-glow: var(--bs-primary);background-image:radial-gradient(120% 100% at 0% 0%, color-mix(in srgb, var(--card-glow) 16%, transparent), transparent 65%)}.card:hover,.card.show{border-color:var(--card-glow)}.card::before,.card::after{content:\"\";position:absolute;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .2s ease}.card::before{inset:-1px;padding:1px;background:linear-gradient(135deg, var(--card-glow), color-mix(in srgb, var(--card-glow) 35%, transparent) 45%, color-mix(in srgb, var(--card-glow) 90%, transparent));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}.card::after{inset:0;z-index:-1;box-shadow:0 0 22px 0 color-mix(in srgb, var(--card-glow) 50%, transparent),0 10px 28px -10px color-mix(in srgb, var(--card-glow) 75%, transparent)}.card:hover::before,.card:hover::after,.card.show::before,.card.show::after,.card--selected::before,.card--selected::after{opacity:1}.card--selected::after{box-shadow:0 0 26px 2px color-mix(in srgb, var(--card-glow) 55%, transparent),0 10px 28px -8px color-mix(in srgb, var(--card-glow) 80%, transparent)}.card--colored{background-image:radial-gradient(120% 100% at 0% 0%, color-mix(in srgb, var(--card-glow) 22%, transparent), transparent 70%)}.connection-group--recent{padding:12px 12px 0;margin-top:-12px;margin-left:-12px;margin-right:-12px}@media(prefers-reduced-motion: reduce){.card::before,.card::after{transition:none}}";
module.exports = __WEBPACK_NAMESPACE_OBJECT__;
});

// MODULE: ./src/components/hostEditor.component.scss
var components_hostEditor_component_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {
const __WEBPACK_NAMESPACE_OBJECT__ = ".modal-body{padding:20px}.modal-body .form-label{font-size:12px;font-weight:600;margin-bottom:4px}.jump-chain{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid color-mix(in srgb, var(--bs-body-color) 25%, transparent);border-radius:6px;background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);font-size:12px;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent)}.jump-chain span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.jump-chain i{font-size:11px;color:var(--bs-primary);flex-shrink:0}.jump-chain{flex-wrap:wrap}.jump-chain .jump-chain-target{color:var(--bs-body-color);font-weight:600}.jump-chain .jump-chain-hop--inline{font-style:italic}.jump-hop{border:1px solid color-mix(in srgb, var(--bs-body-color) 20%, transparent);border-radius:6px;padding:8px 10px;margin-bottom:6px}.jump-hop-head{display:flex;align-items:center;gap:8px}.jump-hop-num{flex:0 0 auto;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;background:var(--bs-primary);color:var(--theme-primary-fg, var(--bs-white))}.jump-hop-mode{flex:0 0 170px;width:170px}.jump-hop-host{flex:1 1 auto;min-width:0}.jump-hop-spacer{flex:1 1 auto}.jump-hop-actions{flex:0 0 auto}.jump-chain .jump-chain-you{opacity:.8}.jump-chain .jump-chain-hop--inherited{opacity:.55}.jump-hint{font-weight:400;color:color-mix(in srgb, var(--bs-body-color) 70%, transparent)}.modal-close{margin-left:auto;padding:4px 8px;line-height:1;font-size:1.15rem;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);background:rgba(0,0,0,0);border:1px solid rgba(0,0,0,0)}.modal-close:hover,.modal-close:focus-visible{color:var(--bs-body-color);background:color-mix(in srgb, var(--bs-body-color) 10%, transparent)}.form-control,.form-select{border:1px solid color-mix(in srgb, var(--bs-body-color) 28%, transparent);background-color:color-mix(in srgb, var(--bs-body-color) 4%, var(--bs-body-bg));color:var(--bs-body-color)}.form-control:focus,.form-select:focus{border-color:var(--bs-primary);box-shadow:0 0 0 .2rem rgba(var(--bs-primary-rgb), 0.15)}.form-control::placeholder{color:color-mix(in srgb, var(--bs-body-color) 55%, transparent)}.form-control:disabled,.form-control[readonly]{background-color:color-mix(in srgb, var(--bs-body-color) 8%, var(--bs-body-bg))}:host{display:block;border-radius:var(--bs-modal-border-radius, 0.5rem);box-shadow:0 0 48px -10px color-mix(in srgb, var(--dialog-glow, var(--bs-primary)) 45%, transparent),0 24px 60px -28px color-mix(in srgb, var(--dialog-glow, var(--bs-primary)) 60%, transparent);transition:box-shadow .25s ease}";
module.exports = __WEBPACK_NAMESPACE_OBJECT__;
});

// MODULE: ./src/components/multiExecTab.component.scss
var components_multiExecTab_component_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {
const __WEBPACK_NAMESPACE_OBJECT__ = ":host{display:flex;flex-direction:column;height:100%;min-height:0;overflow:hidden;background:var(--bs-body-bg)}.me-layout{display:flex;flex-direction:column;height:100%;min-height:0;overflow:hidden;position:relative}.me-layout--drag-over{outline:2px dashed var(--bs-primary);outline-offset:-3px}.me-drag-overlay{position:absolute;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(var(--bs-primary-rgb), 0.15);border:2px dashed var(--bs-primary);font-size:1.1rem;font-weight:600;color:var(--bs-primary);pointer-events:none}.me-drop-hint,.me-loading{flex:1 1 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);min-height:0}.me-drop-hint{font-size:.85rem;gap:4px;border:2px dashed color-mix(in srgb, var(--bs-body-color) 30%, transparent);margin:12px;border-radius:8px}.me-panes{flex:1 1 auto;display:grid;gap:3px;overflow:hidden;background:var(--bs-body-bg);min-width:0;min-height:0;width:100%;height:100%;align-items:stretch;align-content:stretch;grid-auto-rows:minmax(0, 1fr);grid-auto-columns:minmax(0, 1fr)}.me-pane{display:flex;flex-direction:column;overflow:hidden;min-width:0;min-height:0;width:100%;height:100%;border-top:3px solid color-mix(in srgb, var(--bs-body-color) 20%, transparent);transition:border-top-color .15s}.me-pane--active{border-top-color:var(--bs-primary)}.me-pane--drag-over{border-top-color:var(--bs-warning);outline:1px dashed var(--bs-warning)}.me-pane-header{display:flex;align-items:center;gap:5px;padding:2px 6px;background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);font-size:.7rem;color:var(--bs-body-color);flex:0 0 auto;cursor:grab;border-bottom:1px solid color-mix(in srgb, var(--bs-body-color) 30%, transparent)}.me-pane-header:active{cursor:grabbing}.me-pane-header i{font-size:.65rem}.me-pane-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.me-pane-close{display:inline-flex;align-items:center;justify-content:center;flex:0 0 20px;width:20px;height:20px;margin-left:4px;background:color-mix(in srgb, var(--bs-body-color) 16%, transparent);border:1px solid color-mix(in srgb, var(--bs-body-color) 45%, transparent);border-radius:4px;color:var(--bs-body-color);cursor:pointer;padding:0;font-size:.68rem;line-height:1;opacity:1;transition:opacity .15s,background .15s,border-color .15s,color .15s}.me-pane-close:hover{background:color-mix(in srgb, var(--bs-danger) 15%, transparent);border-color:color-mix(in srgb, var(--bs-danger) 50%, transparent);color:var(--bs-danger);opacity:1}.me-pane-body{display:contents}.me-pane ::ng-deep ssh-tab,.me-pane ::ng-deep telnet-tab,.me-pane ::ng-deep serial-tab,.me-pane ::ng-deep base-terminal-tab,.me-pane ::ng-deep [class*=-tab]{flex:1 1 auto;min-width:0;min-height:0;width:100%;height:100%;overflow:hidden;display:flex;flex-direction:column}.me-pane ::ng-deep .content{flex:1 1 auto;min-width:0;min-height:0;width:100%;overflow:hidden}.me-pane ::ng-deep terminal-toolbar{flex-shrink:0}.me-pane ::ng-deep .terminal-toolbar-spacer{display:none}.me-cmdbar{flex:0 0 auto;border-top:1px solid color-mix(in srgb, var(--bs-body-color) 20%, transparent);background:var(--bs-body-bg);padding:8px 12px;display:flex;flex-direction:column;gap:7px}.me-cmdbar-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.me-cmdbar-label{font-size:.75rem;font-weight:700;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;flex-shrink:0}.me-chips{display:flex;flex-wrap:wrap;gap:4px;flex:1 1 auto;min-width:0}.me-chip-wrap{display:inline-flex;align-items:center}.me-chip-wrap:hover .me-chip-remove{opacity:1}.me-chip-remove{display:inline-flex;align-items:center;justify-content:center;flex:0 0 20px;width:20px;height:20px;box-sizing:border-box;background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);border:1px solid color-mix(in srgb, var(--bs-body-color) 30%, transparent);border-radius:4px;color:var(--bs-body-color);cursor:pointer;padding:0;font-size:.62rem;line-height:1;opacity:.9;transition:opacity .15s,color .15s,background .15s,border-color .15s;margin-left:4px}.me-chip-remove:hover{color:var(--bs-danger);background:color-mix(in srgb, var(--bs-danger) 15%, transparent);border-color:color-mix(in srgb, var(--bs-danger) 50%, transparent);opacity:1}.me-chip-remove i{pointer-events:none}.me-chip{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:100px;font-size:.75rem;font-weight:650;border:1px solid color-mix(in srgb, var(--bs-body-color) 45%, transparent);background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);color:var(--bs-body-color);opacity:1;cursor:pointer;transition:all .15s;user-select:none}.me-chip i{font-size:.6rem}.me-group-dot{display:inline-block;width:7px;height:7px;border-radius:50%;flex-shrink:0}.me-chip--on{border-color:var(--bs-primary);background:rgba(var(--bs-primary-rgb), 0.24);color:var(--bs-body-color);opacity:1;box-shadow:0 0 0 2px rgba(var(--bs-primary-rgb), 0.14)}.me-chip:hover:not(.me-chip--on){border-color:rgba(var(--bs-primary-rgb), 0.5);color:var(--bs-primary);opacity:1}.me-addhost-wrap{position:relative;flex-shrink:0}.me-addhost-input-wrap{display:flex;align-items:center;gap:5px;background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);border:1px solid color-mix(in srgb, var(--bs-body-color) 45%, transparent);border-radius:4px;padding:2px 7px;transition:border-color .15s,box-shadow .15s}.me-addhost-input-wrap:hover{border-color:color-mix(in srgb, var(--bs-body-color) 70%, transparent)}.me-addhost-input-wrap:focus-within{border-color:var(--bs-primary)}.me-addhost-icon{font-size:.65rem;color:color-mix(in srgb, var(--bs-body-color) 85%, transparent);flex-shrink:0}.me-addhost-input{background:none;border:none;outline:none;color:var(--bs-body-color);font-size:.72rem;font-weight:600;width:90px;min-width:0;transition:width .15s}.me-addhost-input:focus{width:160px}.me-addhost-input::placeholder{color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);opacity:1}.me-addhost-clear{font-size:.6rem;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent);cursor:pointer;flex-shrink:0;transition:color .1s}.me-addhost-clear:hover{color:var(--bs-body-color)}.me-addhost-results{position:absolute;bottom:calc(100% + 6px);right:0;min-width:210px;max-height:240px;overflow-y:auto;background:var(--bs-body-bg);border:1px solid color-mix(in srgb, var(--bs-body-color) 25%, transparent);border-radius:6px;box-shadow:0 -6px 20px rgba(0,0,0,.45);z-index:200;padding:4px 0}.me-addhost-item{display:flex;align-items:center;width:100%;padding:5px 12px;background:none;border:none;color:var(--bs-body-color);font-size:.8rem;text-align:left;cursor:pointer;transition:background .1s,color .1s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.me-addhost-item:hover,.me-addhost-item--active{background:rgba(var(--bs-primary-rgb), 0.15);color:var(--bs-primary)}.me-addhost-empty{padding:6px 12px;font-size:.75rem;color:color-mix(in srgb, var(--bs-body-color) 80%, transparent)}.me-btn{padding:2px 9px;border-radius:4px;font-size:.72rem;font-weight:650;border:1px solid color-mix(in srgb, var(--bs-body-color) 45%, transparent);background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);color:var(--bs-body-color);opacity:1;cursor:pointer;white-space:nowrap;transition:all .15s}.me-btn:focus-visible{outline:2px solid var(--bs-primary);outline-offset:1px}.me-btn:hover{background:var(--bs-primary);border-color:var(--bs-primary);color:var(--theme-primary-fg, var(--bs-white));opacity:1}.me-broadcast-row{display:flex;align-items:center;gap:7px;padding:5px 10px;border-radius:5px;border:1px solid color-mix(in srgb, var(--bs-body-color) 45%, transparent);background:color-mix(in srgb, var(--bs-body-color) 8%, transparent);color:var(--bs-body-color);font-size:.78rem;cursor:text;outline:none;transition:border-color .15s,background .15s,box-shadow .15s;user-select:none}.me-broadcast-row:focus,.me-broadcast-row--active{border-color:var(--bs-primary);background:rgba(var(--bs-primary-rgb), 0.12);color:var(--bs-body-color);box-shadow:0 0 0 2px rgba(var(--bs-primary-rgb), 0.14)}.me-broadcast-row--empty{opacity:.5;cursor:default}.me-broadcast-icon{font-size:.72rem;flex-shrink:0}.me-broadcast-hint{font-style:italic}.me-broadcast-typing{display:flex;align-items:center;gap:4px;color:var(--bs-primary);font-weight:600}.me-broadcast-cursor{animation:me-blink 1s step-end infinite}@keyframes me-blink{0%,100%{opacity:1}50%{opacity:0}}";
module.exports = __WEBPACK_NAMESPACE_OBJECT__;
});

// MODULE: ./src/components/connectionPanel.component.html
var connectionPanel_component_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {
const __WEBPACK_NAMESPACE_OBJECT__ = "\n<input id=\"cm-import-file\" type=\"file\" accept=\".json\" style=\"display:none\" (change)=\"importConnections($event)\">\n<div class=\"content\" [class.home-compact]=\"viewMode === 'compact'\" [style.--home-card-width]=\"compactCardWidth + 'px'\" (mousedown)=\"onBlankAreaMouseDown($event)\" (click)=\"onBlankAreaClick($event)\">\n  <!-- ── Header ──────────────────────────────────────────────────────────────-->\n  <div class=\"header-section\">\n    <div class=\"header-top\">\n      <div class=\"header-left\">\n        <button class=\"back-btn\" *ngIf=\"selectedGroup\" title=\"Back\" aria-label=\"Back\" (click)=\"backToRoot()\"><i class=\"fas fa-arrow-left\"></i></button>\n        <h3>{{ selectedGroup ? selectedGroup.name : 'Tabby Home' }}</h3>\n      </div>\n      <div class=\"header-right\">\n        <button class=\"view-btn\" [ngbTooltip]=\"sortLabel\" [attr.aria-label]=\"sortLabel\" [openDelay]=\"40\" container=\"body\" (click)=\"cycleSortMode()\"><i [class]=\"sortIcon\"></i></button>\n        <button class=\"view-btn\" ngbTooltip=\"Check connection status\" aria-label=\"Check connection status\" [openDelay]=\"40\" container=\"body\" (click)=\"checkAllStatuses()\" [class.active]=\"isCheckingStatus\"><i class=\"fas fa-wifi\"></i></button>\n        <button class=\"view-btn\" ngbTooltip=\"Export connections\" aria-label=\"Export connections\" [openDelay]=\"40\" container=\"body\" (click)=\"exportConnections()\"><i class=\"fas fa-file-export\"></i></button>\n        <button class=\"view-btn\" ngbTooltip=\"Import connections\" aria-label=\"Import connections\" [openDelay]=\"40\" container=\"body\" (click)=\"triggerImport()\"><i class=\"fas fa-file-import\"></i></button>\n        <div class=\"header-divider\"></div>\n        <button class=\"view-btn\" [class.active]=\"viewMode === 'grid'\" (click)=\"setViewMode('grid')\" ngbTooltip=\"Grid\" aria-label=\"Grid view\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-th-large\"></i></button>\n        <button class=\"view-btn\" [class.active]=\"viewMode === 'compact'\" (click)=\"setViewMode('compact')\" ngbTooltip=\"Compact grid\" aria-label=\"Compact grid\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-th\"></i></button>\n        <button class=\"view-btn\" [class.active]=\"viewMode === 'list'\" (click)=\"setViewMode('list')\" ngbTooltip=\"List\" aria-label=\"List view\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-list\"></i></button>\n      </div>\n    </div>\n    <div class=\"search-wrap\">\n      <input class=\"form-control\" #searchInput type=\"text\" placeholder=\"Search connections... (press / for commands)\" [(ngModel)]=\"searchQuery\" (keydown)=\"onSearchKeyDown($event)\" (input)=\"onSearchInput()\" (blur)=\"onSearchBlur()\">\n      <button class=\"search-clear\" *ngIf=\"searchQuery\" (click)=\"clearSearch()\"><i class=\"fas fa-times\"></i></button>\n      <div class=\"search-suggestions\" *ngIf=\"showSuggestions &amp;&amp; visibleSuggestions.length\">\n        <div class=\"suggestions-header\"><span class=\"suggestions-trigger\" *ngIf=\"visibleSuggestions[0]?.kind !== 'value'\">/</span><span>{{ suggestionsTitle }}</span></div>\n        <ng-container *ngFor=\"let s of visibleSuggestions; let i = index\">\n          <div class=\"suggestions-section-label\" *ngIf=\"i === 0 || s.section !== visibleSuggestions[i - 1].section\">{{ s.section }}</div>\n          <div class=\"suggestion-item\" [class.active]=\"i === suggestionIndex\" (mousedown)=\"$event.preventDefault(); applySuggestion(s)\">\n            <div class=\"suggestion-icon\"><i [class]=\"s.icon\"></i></div>\n            <div class=\"suggestion-body\"><code class=\"suggestion-label\">{{ s.label }}</code><span class=\"suggestion-hint\">{{ s.hint }}</span></div>\n          </div>\n        </ng-container>\n        <div class=\"suggestions-footer\" *ngIf=\"visibleSuggestions[0]?.kind !== 'value'\"><kbd>↑↓</kbd><span>navigate</span><kbd>↵</kbd><span>apply</span><kbd>Esc</kbd><span>close</span></div><div class=\"suggestions-footer\" *ngIf=\"visibleSuggestions[0]?.kind === 'value'\"><kbd>Tab</kbd><span>insert</span><kbd>↑↓</kbd><span>choose, then ↵</span><kbd>Esc</kbd><span>close</span></div>\n      </div>\n    </div>\n  </div>\n  <!-- ── Scroll body ──────────────────────────────────────────────────────────-->\n  <div class=\"scroll-container\">\n    <!-- SEARCH RESULTS-->\n    <ng-container *ngIf=\"searchQuery\">\n      <div class=\"group-title\"><span>{{ searchResults.length }} result{{ searchResults.length !== 1 ? 's' : '' }} for \"{{ searchQuery }}\"</span></div>\n      <div class=\"list-group\" *ngIf=\"searchResults.length\">\n        <div class=\"list-item\" *ngFor=\"let host of searchResults; let i = index\" [class.list-item--selected]=\"isHostSelected(host)\" [class.list-item--active]=\"isHostActive(host)\" [class.keyboard-selected]=\"i === selectedSearchIndex\" (click)=\"onSearchResultClick(host, i, $event)\" (contextmenu)=\"onHostContextMenu(host, $event)\" (dblclick)=\"onHostDoubleClick(host, $event)\" draggable=\"true\" (dragstart)=\"onDragStart(host, $event)\" (dragend)=\"onDragEnd($event)\" [class.drag-over]=\"dragOverHostId === host.id\" (dragover)=\"onDragOverHost($event, host.id)\" (dragleave)=\"onDragLeave()\" (drop)=\"onDropOnHost(host)\"><span class=\"status-dot\" [attr.title]=\"getHostStatus(host) !== 'unknown' ? 'Status: ' + getHostStatus(host) : null\" [ngClass]=\"{'status-online': getHostStatus(host) === 'online', 'status-offline': getHostStatus(host) === 'offline', 'status-checking': getHostStatus(host) === 'checking'}\"></span><span class=\"icon\" [style.color]=\"getHostIconColor(host)\"><i [class]=\"getHostIcon(host)\"></i></span>\n          <div class=\"list-body\"><span class=\"list-title\"><span class=\"group-dot group-dot--inline\" *ngIf=\"!selectedGroup &amp;&amp; getHostGroupColor(host)\" [style.background]=\"getHostGroupColor(host)\" [title]=\"getHostGroup(host)?.name\"></span>{{ host.name }}</span><span class=\"list-sub\">{{ getHostDescription(host) }}</span><div class=\"host-tags\" *ngIf=\"getHostTagChips(host).length\"><span class=\"host-tag\" *ngFor=\"let c of getHostTagChips(host)\" [class.host-tag--group]=\"c.fromGroup\" [class.host-tag--match]=\"c.match\" [title]=\"c.fromGroup ? 'Tag from group ' + c.group : 'Tag'\"><i class=\"fas fa-folder\" *ngIf=\"c.fromGroup\"></i>{{ c.tag }}</span></div><span class=\"list-group-tag\" *ngIf=\"getHostGroup(host)\" (click)=\"openGroupFromSearch(host, $event)\"><i class=\"fas fa-folder me-1\"></i>{{ getHostGroup(host)?.name }}</span></div>\n          <div class=\"card-options\" ngbDropdown placement=\"bottom-end top-end\" (openChange)=\"submenuKey = null\">\n            <button class=\"btn-dots\" ngbDropdownToggle title=\"Actions\" aria-label=\"Actions\" (click)=\"$event.stopPropagation()\"><i class=\"fas fa-ellipsis-v\"></i></button>\n            <div class=\"dropdown-menu\" ngbDropdownMenu>\n              <button class=\"dropdown-item\" ngbDropdownItem (click)=\"connect(host); $event.stopPropagation()\"><i class=\"fas fa-play me-2\"></i>Connect</button>\n              <div class=\"dropdown-divider\"></div>\n              <button class=\"dropdown-item\" ngbDropdownItem (click)=\"duplicateHost(host, $event)\"><i class=\"fas fa-copy me-2\"></i>Duplicate</button><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canCopySshCommand(host)\" (click)=\"copySshCommands([host]); $event.stopPropagation()\"><i class=\"fas fa-terminal me-2\"></i>Copy SSH command</button>\n              <button class=\"cm-submenu-toggle\" type=\"button\" (click)=\"toggleSubmenu('move:' + host.id, $event)\" [attr.aria-expanded]=\"submenuKey === 'move:' + host.id\"><i class=\"fas fa-folder-open me-2\"></i>Move to{{ getMoveScope(host).length > 1 ? ' (' + getMoveScope(host).length + ')' : '' }}<i class=\"fas cm-submenu-chevron\" [class.fa-chevron-down]=\"submenuKey === 'move:' + host.id\" [class.fa-chevron-right]=\"submenuKey !== 'move:' + host.id\"></i></button><div class=\"cm-submenu\" *ngIf=\"submenuKey === 'move:' + host.id\"><button class=\"dropdown-item\" ngbDropdownItem *ngFor=\"let g of groupsByName\" [disabled]=\"isMoveTargetCurrent(host, g.id)\" [title]=\"g.name\" (click)=\"moveToGroup(host, g.id, $event)\"><i class=\"fas fa-folder me-2\"></i><span class=\"cm-submenu-label\">{{ g.name }}</span><i class=\"fas fa-check ms-auto\" *ngIf=\"isMoveTargetCurrent(host, g.id)\"></i></button><div class=\"cm-submenu-empty\" *ngIf=\"!groupsByName.length\">No groups</div><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canMoveToNoGroup(host)\" (click)=\"moveToGroup(host, null, $event)\"><i class=\"fas fa-times-circle me-2\"></i>No group</button></div><button class=\"dropdown-item\" ngbDropdownItem (click)=\"editHost(host, $event)\"><i class=\"fas fa-pencil-alt me-2\"></i>Edit</button>\n              <button class=\"dropdown-item text-danger\" ngbDropdownItem (click)=\"deleteHost(host, $event)\"><i class=\"fas fa-trash me-2\"></i>Delete</button>\n            </div>\n          </div>\n        </div>\n      </div>\n      <div class=\"empty-state\" *ngIf=\"!searchResults.length\"><i class=\"fas fa-search fa-2x mb-2\"></i>\n        <p>No results found</p>\n      </div>\n    </ng-container>\n    <!-- ROOT VIEW-->\n    <ng-container *ngIf=\"!selectedGroup &amp;&amp; !searchQuery\">\n      <!-- Recent-->\n      <ng-container *ngIf=\"recentHosts.length\">\n        <div class=\"group-title\"><span>Recent</span><button class=\"btn-new\" *ngIf=\"recentHosts.length > 1\" (click)=\"recentExpanded = !recentExpanded\" [attr.aria-expanded]=\"recentExpanded\"><i [class]=\"recentExpanded ? 'fas fa-chevron-up' : 'fas fa-chevron-down'\"></i>{{ recentExpanded ? 'Show less' : 'Show more' }}</button></div>\n        <div class=\"connection-group connection-group--recent\" [class.connection-group--expanded]=\"recentExpanded\" *ngIf=\"viewMode !== 'list'\">\n          <div class=\"card\" *ngFor=\"let host of (viewMode === 'compact' &amp;&amp; !recentExpanded ? recentHosts.slice(0, 3) : recentHosts)\" [class.card--selected]=\"isHostSelected(host)\" [class.card--active]=\"isHostActive(host)\" draggable=\"true\" (dragstart)=\"onDragStart(host, $event)\" (dragend)=\"onDragEnd($event)\" [class.drag-over]=\"dragOverHostId === host.id\" (dragover)=\"onDragOverHost($event, host.id)\" (dragleave)=\"onDragLeave()\" (drop)=\"onDropOnHost(host)\" (click)=\"onHostClick(host, $event)\" (contextmenu)=\"onHostContextMenu(host, $event)\" (dblclick)=\"onHostDoubleClick(host, $event)\">\n            <div class=\"card-body\">\n              <div class=\"card-top\"><span class=\"icon\" [style.color]=\"getHostIconColor(host)\"><i [class]=\"getHostIcon(host)\"></i></span><span class=\"group-dot\" *ngIf=\"!selectedGroup &amp;&amp; getHostGroupColor(host)\" [style.background]=\"getHostGroupColor(host)\" [title]=\"getHostGroup(host)?.name\"></span>\n                <h6 [title]=\"host.name\">{{ host.name }}</h6>\n              </div><div class=\"host-tags\" *ngIf=\"getHostTagChips(host).length\"><span class=\"host-tag\" *ngFor=\"let c of getHostTagChips(host)\" [class.host-tag--group]=\"c.fromGroup\" [class.host-tag--match]=\"c.match\" [title]=\"c.fromGroup ? 'Tag from group ' + c.group : 'Tag'\"><i class=\"fas fa-folder\" *ngIf=\"c.fromGroup\"></i>{{ c.tag }}</span></div>\n              <div class=\"info-text\">\n                <p [title]=\"getHostDescription(host)\">{{ getHostDescription(host) }}</p>\n              </div>\n            </div><span class=\"status-dot card-status-dot\" [attr.title]=\"getHostStatus(host) !== 'unknown' ? 'Status: ' + getHostStatus(host) : null\" [ngClass]=\"{'status-online': getHostStatus(host) === 'online', 'status-offline': getHostStatus(host) === 'offline', 'status-checking': getHostStatus(host) === 'checking'}\"></span>\n            <div class=\"card-options\" ngbDropdown container=\"body\" placement=\"bottom-end top-end\" (openChange)=\"submenuKey = null\">\n              <button class=\"btn-dots\" ngbDropdownToggle title=\"Actions\" aria-label=\"Actions\" (click)=\"$event.stopPropagation()\"><i class=\"fas fa-ellipsis-v\"></i></button>\n              <div class=\"dropdown-menu\" ngbDropdownMenu>\n                <button class=\"dropdown-item\" ngbDropdownItem (click)=\"connect(host); $event.stopPropagation()\"><i class=\"fas fa-play me-2\"></i>Connect</button>\n                <div class=\"dropdown-divider\"></div>\n                <button class=\"dropdown-item\" ngbDropdownItem (click)=\"duplicateHost(host, $event)\"><i class=\"fas fa-copy me-2\"></i>Duplicate</button><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canCopySshCommand(host)\" (click)=\"copySshCommands([host]); $event.stopPropagation()\"><i class=\"fas fa-terminal me-2\"></i>Copy SSH command</button>\n                <button class=\"cm-submenu-toggle\" type=\"button\" (click)=\"toggleSubmenu('move:' + host.id, $event)\" [attr.aria-expanded]=\"submenuKey === 'move:' + host.id\"><i class=\"fas fa-folder-open me-2\"></i>Move to{{ getMoveScope(host).length > 1 ? ' (' + getMoveScope(host).length + ')' : '' }}<i class=\"fas cm-submenu-chevron\" [class.fa-chevron-down]=\"submenuKey === 'move:' + host.id\" [class.fa-chevron-right]=\"submenuKey !== 'move:' + host.id\"></i></button><div class=\"cm-submenu\" *ngIf=\"submenuKey === 'move:' + host.id\"><button class=\"dropdown-item\" ngbDropdownItem *ngFor=\"let g of groupsByName\" [disabled]=\"isMoveTargetCurrent(host, g.id)\" [title]=\"g.name\" (click)=\"moveToGroup(host, g.id, $event)\"><i class=\"fas fa-folder me-2\"></i><span class=\"cm-submenu-label\">{{ g.name }}</span><i class=\"fas fa-check ms-auto\" *ngIf=\"isMoveTargetCurrent(host, g.id)\"></i></button><div class=\"cm-submenu-empty\" *ngIf=\"!groupsByName.length\">No groups</div><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canMoveToNoGroup(host)\" (click)=\"moveToGroup(host, null, $event)\"><i class=\"fas fa-times-circle me-2\"></i>No group</button></div><button class=\"dropdown-item\" ngbDropdownItem (click)=\"editHost(host, $event)\"><i class=\"fas fa-pencil-alt me-2\"></i>Edit</button>\n                <button class=\"dropdown-item text-danger\" ngbDropdownItem (click)=\"deleteHost(host, $event)\"><i class=\"fas fa-trash me-2\"></i>Delete</button>\n              </div>\n            </div>\n          </div>\n        </div>\n        <div class=\"list-group connection-group--recent-list\" [class.connection-group--expanded]=\"recentExpanded\" *ngIf=\"viewMode === 'list'\">\n          <div class=\"list-item\" *ngFor=\"let host of (recentExpanded ? recentHosts : recentHosts.slice(0, 2))\" [class.list-item--selected]=\"isHostSelected(host)\" [class.list-item--active]=\"isHostActive(host)\" draggable=\"true\" (dragstart)=\"onDragStart(host, $event)\" (dragend)=\"onDragEnd($event)\" [class.drag-over]=\"dragOverHostId === host.id\" (dragover)=\"onDragOverHost($event, host.id)\" (dragleave)=\"onDragLeave()\" (drop)=\"onDropOnHost(host)\" (click)=\"onHostClick(host, $event)\" (contextmenu)=\"onHostContextMenu(host, $event)\" (dblclick)=\"onHostDoubleClick(host, $event)\"><span class=\"status-dot\" [attr.title]=\"getHostStatus(host) !== 'unknown' ? 'Status: ' + getHostStatus(host) : null\" [ngClass]=\"{'status-online': getHostStatus(host) === 'online', 'status-offline': getHostStatus(host) === 'offline', 'status-checking': getHostStatus(host) === 'checking'}\"></span><span class=\"icon\" [style.color]=\"getHostIconColor(host)\"><i [class]=\"getHostIcon(host)\"></i></span>\n            <div class=\"list-body\"><span class=\"list-title\"><span class=\"group-dot group-dot--inline\" *ngIf=\"!selectedGroup &amp;&amp; getHostGroupColor(host)\" [style.background]=\"getHostGroupColor(host)\" [title]=\"getHostGroup(host)?.name\"></span>{{ host.name }}</span><span class=\"list-sub\">{{ getHostDescription(host) }}</span><div class=\"host-tags\" *ngIf=\"getHostTagChips(host).length\"><span class=\"host-tag\" *ngFor=\"let c of getHostTagChips(host)\" [class.host-tag--group]=\"c.fromGroup\" [class.host-tag--match]=\"c.match\" [title]=\"c.fromGroup ? 'Tag from group ' + c.group : 'Tag'\"><i class=\"fas fa-folder\" *ngIf=\"c.fromGroup\"></i>{{ c.tag }}</span></div></div>\n            <div class=\"card-options\" ngbDropdown container=\"body\" placement=\"bottom-end top-end\" (openChange)=\"submenuKey = null\">\n              <button class=\"btn-dots\" ngbDropdownToggle title=\"Actions\" aria-label=\"Actions\" (click)=\"$event.stopPropagation()\"><i class=\"fas fa-ellipsis-v\"></i></button>\n              <div class=\"dropdown-menu\" ngbDropdownMenu>\n                <button class=\"dropdown-item\" ngbDropdownItem (click)=\"connect(host); $event.stopPropagation()\"><i class=\"fas fa-play me-2\"></i>Connect</button>\n                <div class=\"dropdown-divider\"></div>\n                <button class=\"dropdown-item\" ngbDropdownItem (click)=\"duplicateHost(host, $event)\"><i class=\"fas fa-copy me-2\"></i>Duplicate</button><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canCopySshCommand(host)\" (click)=\"copySshCommands([host]); $event.stopPropagation()\"><i class=\"fas fa-terminal me-2\"></i>Copy SSH command</button>\n                <button class=\"cm-submenu-toggle\" type=\"button\" (click)=\"toggleSubmenu('move:' + host.id, $event)\" [attr.aria-expanded]=\"submenuKey === 'move:' + host.id\"><i class=\"fas fa-folder-open me-2\"></i>Move to{{ getMoveScope(host).length > 1 ? ' (' + getMoveScope(host).length + ')' : '' }}<i class=\"fas cm-submenu-chevron\" [class.fa-chevron-down]=\"submenuKey === 'move:' + host.id\" [class.fa-chevron-right]=\"submenuKey !== 'move:' + host.id\"></i></button><div class=\"cm-submenu\" *ngIf=\"submenuKey === 'move:' + host.id\"><button class=\"dropdown-item\" ngbDropdownItem *ngFor=\"let g of groupsByName\" [disabled]=\"isMoveTargetCurrent(host, g.id)\" [title]=\"g.name\" (click)=\"moveToGroup(host, g.id, $event)\"><i class=\"fas fa-folder me-2\"></i><span class=\"cm-submenu-label\">{{ g.name }}</span><i class=\"fas fa-check ms-auto\" *ngIf=\"isMoveTargetCurrent(host, g.id)\"></i></button><div class=\"cm-submenu-empty\" *ngIf=\"!groupsByName.length\">No groups</div><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canMoveToNoGroup(host)\" (click)=\"moveToGroup(host, null, $event)\"><i class=\"fas fa-times-circle me-2\"></i>No group</button></div><button class=\"dropdown-item\" ngbDropdownItem (click)=\"editHost(host, $event)\"><i class=\"fas fa-pencil-alt me-2\"></i>Edit</button>\n                <button class=\"dropdown-item text-danger\" ngbDropdownItem (click)=\"deleteHost(host, $event)\"><i class=\"fas fa-trash me-2\"></i>Delete</button>\n              </div>\n            </div>\n          </div>\n        </div>\n      </ng-container>\n      <!-- Groups-->\n      <ng-container *ngIf=\"visibleGroups.length || !searchQuery\">\n        <div class=\"group-title\"><span>Groups</span>\n          <button class=\"btn-new\" (click)=\"addGroup()\"><i class=\"fas fa-plus\"></i>New Group</button>\n        </div>\n        <!-- Grid-->\n        <div class=\"connection-group\" *ngIf=\"viewMode !== 'list'\">\n          <div class=\"card\" *ngFor=\"let group of visibleGroups\" [style.box-shadow]=\"getGroupColor(group) ? 'inset 3px 0 0 ' + getGroupColor(group) : null\" [style.--card-glow]=\"getGroupColor(group)\" [class.card--colored]=\"!!getGroupColor(group)\" [class.drag-over]=\"dragOverGroupId === group.id\" [class.card--dragging]=\"draggedGroup?.id === group.id\" draggable=\"true\" (dragstart)=\"onGroupDragStart(group, $event)\" (dragend)=\"onGroupDragEnd()\" (dragover)=\"onDragOverGroup($event, group.id)\" (dragleave)=\"onDragLeave()\" (drop)=\"onDropOnGroup(group)\" (click)=\"openGroup(group)\" (contextmenu)=\"onGroupContextMenu(groupMenu, $event)\">\n            <div class=\"card-body\">\n              <div class=\"card-top\"><span class=\"icon\" [style.color]=\"getGroupColor(group)\"><i class=\"fas fa-folder\"></i></span>\n                <h6 [title]=\"group.name\">{{ group.name }}</h6>\n              </div><div class=\"host-tags\" *ngIf=\"getGroupTags(group).length\"><span class=\"host-tag\" *ngFor=\"let t of getGroupTags(group)\" title=\"Group tag — every host in the group has it\">{{ t }}</span></div>\n              <div class=\"info-text\">\n                <p>{{ hostCountInGroup(group.id) }} host{{ hostCountInGroup(group.id) !== 1 ? 's' : '' }}</p>\n              </div>\n            </div>\n            <div class=\"card-options\" ngbDropdown #groupMenu=\"ngbDropdown\" placement=\"bottom-end top-end\" (openChange)=\"submenuKey = null\">\n              <button class=\"btn-dots\" ngbDropdownToggle title=\"Actions\" aria-label=\"Actions\" (click)=\"$event.stopPropagation()\"><i class=\"fas fa-ellipsis-v\"></i></button>\n              <div class=\"dropdown-menu\" ngbDropdownMenu>\n                <button class=\"cm-submenu-toggle\" type=\"button\" (click)=\"toggleSubmenu('color:' + group.id, $event)\" [attr.aria-expanded]=\"submenuKey === 'color:' + group.id\"><i class=\"fas fa-palette me-2\"></i>Color<i class=\"fas cm-submenu-chevron\" [class.fa-chevron-down]=\"submenuKey === 'color:' + group.id\" [class.fa-chevron-right]=\"submenuKey !== 'color:' + group.id\"></i></button><div class=\"cm-color-row\" *ngIf=\"submenuKey === 'color:' + group.id\" role=\"radiogroup\" aria-label=\"Group color\"><button class=\"cm-swatch\" type=\"button\" role=\"radio\" *ngFor=\"let c of groupPalette\" [class.cm-swatch--on]=\"group.color === c.key\" [attr.aria-checked]=\"group.color === c.key\" [style.background]=\"c.css\" [title]=\"c.label\" [attr.aria-label]=\"c.label\" (click)=\"setGroupColor(group, c.key, $event)\"><i class=\"fas fa-check\" *ngIf=\"group.color === c.key\"></i></button><button class=\"cm-swatch cm-swatch--none\" type=\"button\" role=\"radio\" [class.cm-swatch--on]=\"!getGroupColor(group)\" [attr.aria-checked]=\"!getGroupColor(group)\" title=\"No color\" aria-label=\"No color\" (click)=\"setGroupColor(group, '', $event)\"><i class=\"fas fa-ban\"></i></button></div><button class=\"dropdown-item\" ngbDropdownItem (click)=\"editGroup(group, $event)\"><i class=\"fas fa-pencil-alt me-2\"></i>Edit</button><button class=\"dropdown-item\" ngbDropdownItem [disabled]=\"!canMoveGroup(group, -1)\" (click)=\"moveGroup(group, -1, $event)\"><i class=\"fas fa-arrow-up me-2\"></i>Move up</button><button class=\"dropdown-item\" ngbDropdownItem [disabled]=\"!canMoveGroup(group, 1)\" (click)=\"moveGroup(group, 1, $event)\"><i class=\"fas fa-arrow-down me-2\"></i>Move down</button>\n                <button class=\"dropdown-item text-danger\" ngbDropdownItem (click)=\"deleteGroup(group, $event)\"><i class=\"fas fa-trash me-2\"></i>Delete</button>\n              </div>\n            </div>\n          </div>\n        </div>\n        <!-- List-->\n        <div class=\"list-group\" *ngIf=\"viewMode === 'list'\">\n          <div class=\"list-item\" *ngFor=\"let group of visibleGroups\" [style.box-shadow]=\"getGroupColor(group) ? 'inset 3px 0 0 ' + getGroupColor(group) : null\" [class.drag-over]=\"dragOverGroupId === group.id\" [class.card--dragging]=\"draggedGroup?.id === group.id\" draggable=\"true\" (dragstart)=\"onGroupDragStart(group, $event)\" (dragend)=\"onGroupDragEnd()\" (dragover)=\"onDragOverGroup($event, group.id)\" (dragleave)=\"onDragLeave()\" (drop)=\"onDropOnGroup(group)\" (click)=\"openGroup(group)\" (contextmenu)=\"onGroupContextMenu(groupMenu, $event)\"><span class=\"icon\" [style.color]=\"getGroupColor(group)\"><i class=\"fas fa-folder\"></i></span>\n            <div class=\"list-body\"><span class=\"list-title\">{{ group.name }}</span><span class=\"list-sub\">{{ hostCountInGroup(group.id) }} host{{ hostCountInGroup(group.id) !== 1 ? 's' : '' }}</span><div class=\"host-tags\" *ngIf=\"getGroupTags(group).length\"><span class=\"host-tag\" *ngFor=\"let t of getGroupTags(group)\" title=\"Group tag — every host in the group has it\">{{ t }}</span></div></div>\n            <div class=\"card-options\" ngbDropdown #groupMenu=\"ngbDropdown\" placement=\"bottom-end top-end\" (openChange)=\"submenuKey = null\">\n              <button class=\"btn-dots\" ngbDropdownToggle title=\"Actions\" aria-label=\"Actions\" (click)=\"$event.stopPropagation()\"><i class=\"fas fa-ellipsis-v\"></i></button>\n              <div class=\"dropdown-menu\" ngbDropdownMenu>\n                <button class=\"cm-submenu-toggle\" type=\"button\" (click)=\"toggleSubmenu('color:' + group.id, $event)\" [attr.aria-expanded]=\"submenuKey === 'color:' + group.id\"><i class=\"fas fa-palette me-2\"></i>Color<i class=\"fas cm-submenu-chevron\" [class.fa-chevron-down]=\"submenuKey === 'color:' + group.id\" [class.fa-chevron-right]=\"submenuKey !== 'color:' + group.id\"></i></button><div class=\"cm-color-row\" *ngIf=\"submenuKey === 'color:' + group.id\" role=\"radiogroup\" aria-label=\"Group color\"><button class=\"cm-swatch\" type=\"button\" role=\"radio\" *ngFor=\"let c of groupPalette\" [class.cm-swatch--on]=\"group.color === c.key\" [attr.aria-checked]=\"group.color === c.key\" [style.background]=\"c.css\" [title]=\"c.label\" [attr.aria-label]=\"c.label\" (click)=\"setGroupColor(group, c.key, $event)\"><i class=\"fas fa-check\" *ngIf=\"group.color === c.key\"></i></button><button class=\"cm-swatch cm-swatch--none\" type=\"button\" role=\"radio\" [class.cm-swatch--on]=\"!getGroupColor(group)\" [attr.aria-checked]=\"!getGroupColor(group)\" title=\"No color\" aria-label=\"No color\" (click)=\"setGroupColor(group, '', $event)\"><i class=\"fas fa-ban\"></i></button></div><button class=\"dropdown-item\" ngbDropdownItem (click)=\"editGroup(group, $event)\"><i class=\"fas fa-pencil-alt me-2\"></i>Edit</button><button class=\"dropdown-item\" ngbDropdownItem [disabled]=\"!canMoveGroup(group, -1)\" (click)=\"moveGroup(group, -1, $event)\"><i class=\"fas fa-arrow-up me-2\"></i>Move up</button><button class=\"dropdown-item\" ngbDropdownItem [disabled]=\"!canMoveGroup(group, 1)\" (click)=\"moveGroup(group, 1, $event)\"><i class=\"fas fa-arrow-down me-2\"></i>Move down</button>\n                <button class=\"dropdown-item text-danger\" ngbDropdownItem (click)=\"deleteGroup(group, $event)\"><i class=\"fas fa-trash me-2\"></i>Delete</button>\n              </div>\n            </div>\n          </div>\n        </div>\n      </ng-container>\n      <!-- Hosts-->\n      <ng-container *ngIf=\"rootHosts.length || !searchQuery\">\n        <div class=\"group-title\"><span>Hosts</span>\n          <div class=\"d-flex gap-2\">\n            <ng-container *ngIf=\"!selectionMode\">\n              <ng-container *ngIf=\"rootHosts.length\">\n                <button class=\"btn-new\" (click)=\"toggleSelectionMode()\" ngbTooltip=\"Select hosts to connect\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-check-square me-1\"></i>Select</button>\n              </ng-container>\n              <button class=\"btn-new\" (click)=\"addHost()\"><i class=\"fas fa-plus\"></i>New Host</button>\n            </ng-container>\n            <ng-container *ngIf=\"selectionMode\"><span class=\"selection-count\">{{ selectedHosts.length }} selected</span>\n              <button class=\"btn-new\" (click)=\"selectAll()\"><i class=\"fas fa-check-double me-1\"></i>All</button>\n              <button class=\"btn-new\" (click)=\"deselectAll()\" *ngIf=\"selectedHosts.length\"><i class=\"fas fa-times me-1\"></i>None</button>\n              <button class=\"btn-new btn-new--primary\" (click)=\"connectSelected()\" *ngIf=\"selectedHosts.length\" ngbTooltip=\"Open selected in tabs\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-play-circle me-1\"></i>Connect</button>\n              <button class=\"btn-new\" (click)=\"bulkEditSelected(selectedHosts)\" *ngIf=\"selectedHosts.length\" ngbTooltip=\"Edit credentials for selected hosts\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-pencil-alt me-1\"></i>Edit</button>\n              <button class=\"btn-new btn-new--primary\" (click)=\"openMultiExecView(selectedHosts)\" *ngIf=\"selectedHosts.length\" ngbTooltip=\"Open MultiExec view with selected hosts\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-broadcast-tower me-1\"></i>MultiExec</button>\n              <button class=\"btn-new\" (click)=\"toggleSelectionMode()\"><i class=\"fas fa-times\"></i>Cancel</button>\n            </ng-container>\n          </div>\n        </div>\n        <!-- Grid-->\n        <div class=\"connection-group\" *ngIf=\"viewMode !== 'list'\">\n          <div class=\"card\" *ngFor=\"let host of rootHosts\" [class.card--selected]=\"isHostSelected(host)\" [class.card--active]=\"isHostActive(host)\" [class.card--selectable]=\"selectionMode\" [attr.draggable]=\"selectionMode ? null : true\" (dragstart)=\"!selectionMode &amp;&amp; onDragStart(host, $event)\" (dragend)=\"onDragEnd($event)\" [class.drag-over]=\"dragOverHostId === host.id\" (dragover)=\"!selectionMode &amp;&amp; onDragOverHost($event, host.id)\" (dragleave)=\"onDragLeave()\" (drop)=\"!selectionMode &amp;&amp; onDropOnHost(host)\" (click)=\"onHostClick(host, $event)\" (contextmenu)=\"onHostContextMenu(host, $event)\" (dblclick)=\"onHostDoubleClick(host, $event)\">\n            <label class=\"host-checkbox\" *ngIf=\"selectionMode\" (click)=\"$event.stopPropagation()\" (dblclick)=\"$event.stopPropagation()\">\n              <input type=\"checkbox\" [checked]=\"isHostSelected(host)\" (click)=\"toggleHostSelection(host, $event)\">\n            </label>\n            <div class=\"card-body\">\n              <div class=\"card-top\"><span class=\"icon\" [style.color]=\"getHostIconColor(host)\"><i [class]=\"getHostIcon(host)\"></i></span><span class=\"group-dot\" *ngIf=\"!selectedGroup &amp;&amp; getHostGroupColor(host)\" [style.background]=\"getHostGroupColor(host)\" [title]=\"getHostGroup(host)?.name\"></span>\n                <h6 [title]=\"host.name\">{{ host.name }}</h6>\n              </div><div class=\"host-tags\" *ngIf=\"getHostTagChips(host).length\"><span class=\"host-tag\" *ngFor=\"let c of getHostTagChips(host)\" [class.host-tag--group]=\"c.fromGroup\" [class.host-tag--match]=\"c.match\" [title]=\"c.fromGroup ? 'Tag from group ' + c.group : 'Tag'\"><i class=\"fas fa-folder\" *ngIf=\"c.fromGroup\"></i>{{ c.tag }}</span></div>\n              <div class=\"info-text\">\n                <p [title]=\"getHostDescription(host)\">{{ getHostDescription(host) }}</p>\n              </div>\n            </div><span class=\"status-dot card-status-dot\" [attr.title]=\"getHostStatus(host) !== 'unknown' ? 'Status: ' + getHostStatus(host) : null\" [ngClass]=\"{'status-online': getHostStatus(host) === 'online', 'status-offline': getHostStatus(host) === 'offline', 'status-checking': getHostStatus(host) === 'checking'}\"></span>\n            <div class=\"card-options\" ngbDropdown placement=\"bottom-end top-end\" (openChange)=\"submenuKey = null\">\n              <button class=\"btn-dots\" ngbDropdownToggle title=\"Actions\" aria-label=\"Actions\" (click)=\"$event.stopPropagation()\"><i class=\"fas fa-ellipsis-v\"></i></button>\n              <div class=\"dropdown-menu\" ngbDropdownMenu>\n                <button class=\"dropdown-item\" ngbDropdownItem (click)=\"connect(host); $event.stopPropagation()\"><i class=\"fas fa-play me-2\"></i>Connect</button>\n                <div class=\"dropdown-divider\"></div>\n                <button class=\"dropdown-item\" ngbDropdownItem (click)=\"duplicateHost(host, $event)\"><i class=\"fas fa-copy me-2\"></i>Duplicate</button><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canCopySshCommand(host)\" (click)=\"copySshCommands([host]); $event.stopPropagation()\"><i class=\"fas fa-terminal me-2\"></i>Copy SSH command</button>\n                <button class=\"cm-submenu-toggle\" type=\"button\" (click)=\"toggleSubmenu('move:' + host.id, $event)\" [attr.aria-expanded]=\"submenuKey === 'move:' + host.id\"><i class=\"fas fa-folder-open me-2\"></i>Move to{{ getMoveScope(host).length > 1 ? ' (' + getMoveScope(host).length + ')' : '' }}<i class=\"fas cm-submenu-chevron\" [class.fa-chevron-down]=\"submenuKey === 'move:' + host.id\" [class.fa-chevron-right]=\"submenuKey !== 'move:' + host.id\"></i></button><div class=\"cm-submenu\" *ngIf=\"submenuKey === 'move:' + host.id\"><button class=\"dropdown-item\" ngbDropdownItem *ngFor=\"let g of groupsByName\" [disabled]=\"isMoveTargetCurrent(host, g.id)\" [title]=\"g.name\" (click)=\"moveToGroup(host, g.id, $event)\"><i class=\"fas fa-folder me-2\"></i><span class=\"cm-submenu-label\">{{ g.name }}</span><i class=\"fas fa-check ms-auto\" *ngIf=\"isMoveTargetCurrent(host, g.id)\"></i></button><div class=\"cm-submenu-empty\" *ngIf=\"!groupsByName.length\">No groups</div><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canMoveToNoGroup(host)\" (click)=\"moveToGroup(host, null, $event)\"><i class=\"fas fa-times-circle me-2\"></i>No group</button></div><button class=\"dropdown-item\" ngbDropdownItem (click)=\"editHost(host, $event)\"><i class=\"fas fa-pencil-alt me-2\"></i>Edit</button>\n                <button class=\"dropdown-item text-danger\" ngbDropdownItem (click)=\"deleteHost(host, $event)\"><i class=\"fas fa-trash me-2\"></i>Delete</button>\n              </div>\n            </div>\n          </div>\n        </div>\n        <!-- List-->\n        <div class=\"list-group\" *ngIf=\"viewMode === 'list'\">\n          <div class=\"list-item\" *ngFor=\"let host of rootHosts\" [class.list-item--selected]=\"isHostSelected(host)\" [class.list-item--active]=\"isHostActive(host)\" [attr.draggable]=\"selectionMode ? null : true\" (dragstart)=\"!selectionMode &amp;&amp; onDragStart(host, $event)\" (dragend)=\"onDragEnd($event)\" [class.drag-over]=\"dragOverHostId === host.id\" (dragover)=\"!selectionMode &amp;&amp; onDragOverHost($event, host.id)\" (dragleave)=\"onDragLeave()\" (drop)=\"!selectionMode &amp;&amp; onDropOnHost(host)\" (click)=\"onHostClick(host, $event)\" (contextmenu)=\"onHostContextMenu(host, $event)\" (dblclick)=\"onHostDoubleClick(host, $event)\">\n            <input class=\"list-checkbox\" *ngIf=\"selectionMode\" type=\"checkbox\" [checked]=\"isHostSelected(host)\" (click)=\"toggleHostSelection(host, $event)\" (dblclick)=\"$event.stopPropagation()\"><span class=\"status-dot\" [attr.title]=\"getHostStatus(host) !== 'unknown' ? 'Status: ' + getHostStatus(host) : null\" [ngClass]=\"{'status-online': getHostStatus(host) === 'online', 'status-offline': getHostStatus(host) === 'offline', 'status-checking': getHostStatus(host) === 'checking'}\"></span><span class=\"icon\" [style.color]=\"getHostIconColor(host)\"><i [class]=\"getHostIcon(host)\"></i></span>\n            <div class=\"list-body\"><span class=\"list-title\"><span class=\"group-dot group-dot--inline\" *ngIf=\"!selectedGroup &amp;&amp; getHostGroupColor(host)\" [style.background]=\"getHostGroupColor(host)\" [title]=\"getHostGroup(host)?.name\"></span>{{ host.name }}</span><span class=\"list-sub\">{{ getHostDescription(host) }}</span><div class=\"host-tags\" *ngIf=\"getHostTagChips(host).length\"><span class=\"host-tag\" *ngFor=\"let c of getHostTagChips(host)\" [class.host-tag--group]=\"c.fromGroup\" [class.host-tag--match]=\"c.match\" [title]=\"c.fromGroup ? 'Tag from group ' + c.group : 'Tag'\"><i class=\"fas fa-folder\" *ngIf=\"c.fromGroup\"></i>{{ c.tag }}</span></div></div>\n            <div class=\"card-options\" ngbDropdown placement=\"bottom-end top-end\" (openChange)=\"submenuKey = null\">\n              <button class=\"btn-dots\" ngbDropdownToggle title=\"Actions\" aria-label=\"Actions\" (click)=\"$event.stopPropagation()\"><i class=\"fas fa-ellipsis-v\"></i></button>\n              <div class=\"dropdown-menu\" ngbDropdownMenu>\n                <button class=\"dropdown-item\" ngbDropdownItem (click)=\"connect(host); $event.stopPropagation()\"><i class=\"fas fa-play me-2\"></i>Connect</button>\n                <div class=\"dropdown-divider\"></div>\n                <button class=\"dropdown-item\" ngbDropdownItem (click)=\"duplicateHost(host, $event)\"><i class=\"fas fa-copy me-2\"></i>Duplicate</button><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canCopySshCommand(host)\" (click)=\"copySshCommands([host]); $event.stopPropagation()\"><i class=\"fas fa-terminal me-2\"></i>Copy SSH command</button>\n                <button class=\"cm-submenu-toggle\" type=\"button\" (click)=\"toggleSubmenu('move:' + host.id, $event)\" [attr.aria-expanded]=\"submenuKey === 'move:' + host.id\"><i class=\"fas fa-folder-open me-2\"></i>Move to{{ getMoveScope(host).length > 1 ? ' (' + getMoveScope(host).length + ')' : '' }}<i class=\"fas cm-submenu-chevron\" [class.fa-chevron-down]=\"submenuKey === 'move:' + host.id\" [class.fa-chevron-right]=\"submenuKey !== 'move:' + host.id\"></i></button><div class=\"cm-submenu\" *ngIf=\"submenuKey === 'move:' + host.id\"><button class=\"dropdown-item\" ngbDropdownItem *ngFor=\"let g of groupsByName\" [disabled]=\"isMoveTargetCurrent(host, g.id)\" [title]=\"g.name\" (click)=\"moveToGroup(host, g.id, $event)\"><i class=\"fas fa-folder me-2\"></i><span class=\"cm-submenu-label\">{{ g.name }}</span><i class=\"fas fa-check ms-auto\" *ngIf=\"isMoveTargetCurrent(host, g.id)\"></i></button><div class=\"cm-submenu-empty\" *ngIf=\"!groupsByName.length\">No groups</div><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canMoveToNoGroup(host)\" (click)=\"moveToGroup(host, null, $event)\"><i class=\"fas fa-times-circle me-2\"></i>No group</button></div><button class=\"dropdown-item\" ngbDropdownItem (click)=\"editHost(host, $event)\"><i class=\"fas fa-pencil-alt me-2\"></i>Edit</button>\n                <button class=\"dropdown-item text-danger\" ngbDropdownItem (click)=\"deleteHost(host, $event)\"><i class=\"fas fa-trash me-2\"></i>Delete</button>\n              </div>\n            </div>\n          </div>\n        </div>\n      </ng-container>\n      <!-- Empty-->\n      <div class=\"empty-state\" *ngIf=\"!visibleGroups.length &amp;&amp; !rootHosts.length &amp;&amp; !searchQuery\"><i class=\"fas fa-server fa-3x mb-3\"></i>\n        <p>No connections yet</p>\n        <div class=\"d-flex gap-2 mt-2\">\n          <button class=\"btn-new\" (click)=\"addGroup()\"><i class=\"fas fa-folder-plus me-1\"></i>New Group</button>\n          <button class=\"btn-new\" (click)=\"addHost()\"><i class=\"fas fa-plus me-1\"></i>New Host</button>\n        </div>\n      </div>\n    </ng-container>\n    <!-- GROUP DRILL-DOWN-->\n    <ng-container *ngIf=\"selectedGroup &amp;&amp; !searchQuery\">\n      <div class=\"group-title\"><span>Hosts</span>\n        <div class=\"d-flex gap-2\">\n          <ng-container *ngIf=\"!selectionMode\">\n            <ng-container *ngIf=\"groupHosts.length\">\n              <button class=\"btn-new\" (click)=\"toggleSelectionMode()\" ngbTooltip=\"Select hosts to connect\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-check-square me-1\"></i>Select</button>\n            </ng-container>\n            <button class=\"btn-new\" (click)=\"addHost(selectedGroup.id)\"><i class=\"fas fa-plus\"></i>New Host</button>\n          </ng-container>\n          <ng-container *ngIf=\"selectionMode\"><span class=\"selection-count\">{{ selectedHosts.length }} selected</span>\n            <button class=\"btn-new\" (click)=\"selectAll()\"><i class=\"fas fa-check-double me-1\"></i>All</button>\n            <button class=\"btn-new\" (click)=\"deselectAll()\" *ngIf=\"selectedHosts.length\"><i class=\"fas fa-times me-1\"></i>None</button>\n            <button class=\"btn-new btn-new--primary\" (click)=\"connectSelected()\" *ngIf=\"selectedHosts.length\" ngbTooltip=\"Open selected in tabs\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-play-circle me-1\"></i>Connect</button>\n            <button class=\"btn-new\" (click)=\"bulkEditSelected(selectedHosts)\" *ngIf=\"selectedHosts.length\" ngbTooltip=\"Edit credentials for selected hosts\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-pencil-alt me-1\"></i>Edit</button>\n              <button class=\"btn-new btn-new--primary\" (click)=\"openMultiExecView(selectedHosts)\" *ngIf=\"selectedHosts.length\" ngbTooltip=\"Open MultiExec view with selected hosts\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-broadcast-tower me-1\"></i>MultiExec</button>\n            <button class=\"btn-new\" (click)=\"toggleSelectionMode()\"><i class=\"fas fa-times\"></i>Cancel</button>\n          </ng-container>\n        </div>\n      </div>\n      <!-- Grid-->\n      <div class=\"connection-group\" *ngIf=\"viewMode !== 'list'\">\n        <div class=\"card\" *ngFor=\"let host of groupHosts\" [class.card--selected]=\"isHostSelected(host)\" [class.card--active]=\"isHostActive(host)\" [class.card--selectable]=\"selectionMode\" [attr.draggable]=\"selectionMode ? null : true\" (dragstart)=\"!selectionMode &amp;&amp; onDragStart(host, $event)\" (dragend)=\"onDragEnd($event)\" [class.drag-over]=\"dragOverHostId === host.id\" (dragover)=\"!selectionMode &amp;&amp; onDragOverHost($event, host.id)\" (dragleave)=\"onDragLeave()\" (drop)=\"!selectionMode &amp;&amp; onDropOnHost(host)\" (click)=\"onHostClick(host, $event)\" (contextmenu)=\"onHostContextMenu(host, $event)\" (dblclick)=\"onHostDoubleClick(host, $event)\">\n          <label class=\"host-checkbox\" *ngIf=\"selectionMode\" (click)=\"$event.stopPropagation()\" (dblclick)=\"$event.stopPropagation()\">\n            <input type=\"checkbox\" [checked]=\"isHostSelected(host)\" (click)=\"toggleHostSelection(host, $event)\">\n          </label>\n          <div class=\"card-body\">\n            <div class=\"card-top\"><span class=\"icon\" [style.color]=\"getHostIconColor(host)\"><i [class]=\"getHostIcon(host)\"></i></span><span class=\"group-dot\" *ngIf=\"!selectedGroup &amp;&amp; getHostGroupColor(host)\" [style.background]=\"getHostGroupColor(host)\" [title]=\"getHostGroup(host)?.name\"></span>\n              <h6 [title]=\"host.name\">{{ host.name }}</h6>\n            </div><div class=\"host-tags\" *ngIf=\"getHostTagChips(host).length\"><span class=\"host-tag\" *ngFor=\"let c of getHostTagChips(host)\" [class.host-tag--group]=\"c.fromGroup\" [class.host-tag--match]=\"c.match\" [title]=\"c.fromGroup ? 'Tag from group ' + c.group : 'Tag'\"><i class=\"fas fa-folder\" *ngIf=\"c.fromGroup\"></i>{{ c.tag }}</span></div>\n            <div class=\"info-text\">\n              <p [title]=\"getHostDescription(host)\">{{ getHostDescription(host) }}</p>\n            </div>\n          </div><span class=\"status-dot card-status-dot\" [attr.title]=\"getHostStatus(host) !== 'unknown' ? 'Status: ' + getHostStatus(host) : null\" [ngClass]=\"{'status-online': getHostStatus(host) === 'online', 'status-offline': getHostStatus(host) === 'offline', 'status-checking': getHostStatus(host) === 'checking'}\"></span>\n          <div class=\"card-options\" ngbDropdown placement=\"bottom-end top-end\" (openChange)=\"submenuKey = null\">\n            <button class=\"btn-dots\" ngbDropdownToggle title=\"Actions\" aria-label=\"Actions\" (click)=\"$event.stopPropagation()\"><i class=\"fas fa-ellipsis-v\"></i></button>\n            <div class=\"dropdown-menu\" ngbDropdownMenu>\n              <button class=\"dropdown-item\" ngbDropdownItem (click)=\"connect(host); $event.stopPropagation()\"><i class=\"fas fa-play me-2\"></i>Connect</button>\n              <div class=\"dropdown-divider\"></div>\n              <button class=\"dropdown-item\" ngbDropdownItem (click)=\"duplicateHost(host, $event)\"><i class=\"fas fa-copy me-2\"></i>Duplicate</button><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canCopySshCommand(host)\" (click)=\"copySshCommands([host]); $event.stopPropagation()\"><i class=\"fas fa-terminal me-2\"></i>Copy SSH command</button>\n              <button class=\"cm-submenu-toggle\" type=\"button\" (click)=\"toggleSubmenu('move:' + host.id, $event)\" [attr.aria-expanded]=\"submenuKey === 'move:' + host.id\"><i class=\"fas fa-folder-open me-2\"></i>Move to{{ getMoveScope(host).length > 1 ? ' (' + getMoveScope(host).length + ')' : '' }}<i class=\"fas cm-submenu-chevron\" [class.fa-chevron-down]=\"submenuKey === 'move:' + host.id\" [class.fa-chevron-right]=\"submenuKey !== 'move:' + host.id\"></i></button><div class=\"cm-submenu\" *ngIf=\"submenuKey === 'move:' + host.id\"><button class=\"dropdown-item\" ngbDropdownItem *ngFor=\"let g of groupsByName\" [disabled]=\"isMoveTargetCurrent(host, g.id)\" [title]=\"g.name\" (click)=\"moveToGroup(host, g.id, $event)\"><i class=\"fas fa-folder me-2\"></i><span class=\"cm-submenu-label\">{{ g.name }}</span><i class=\"fas fa-check ms-auto\" *ngIf=\"isMoveTargetCurrent(host, g.id)\"></i></button><div class=\"cm-submenu-empty\" *ngIf=\"!groupsByName.length\">No groups</div><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canMoveToNoGroup(host)\" (click)=\"moveToGroup(host, null, $event)\"><i class=\"fas fa-times-circle me-2\"></i>No group</button></div><button class=\"dropdown-item\" ngbDropdownItem (click)=\"editHost(host, $event)\"><i class=\"fas fa-pencil-alt me-2\"></i>Edit</button>\n              <button class=\"dropdown-item text-danger\" ngbDropdownItem (click)=\"deleteHost(host, $event)\"><i class=\"fas fa-trash me-2\"></i>Delete</button>\n            </div>\n          </div>\n        </div>\n      </div>\n      <!-- List-->\n      <div class=\"list-group\" *ngIf=\"viewMode === 'list'\">\n        <div class=\"list-item\" *ngFor=\"let host of groupHosts\" [class.list-item--selected]=\"isHostSelected(host)\" [class.list-item--active]=\"isHostActive(host)\" [attr.draggable]=\"selectionMode ? null : true\" (dragstart)=\"!selectionMode &amp;&amp; onDragStart(host, $event)\" (dragend)=\"onDragEnd($event)\" [class.drag-over]=\"dragOverHostId === host.id\" (dragover)=\"!selectionMode &amp;&amp; onDragOverHost($event, host.id)\" (dragleave)=\"onDragLeave()\" (drop)=\"!selectionMode &amp;&amp; onDropOnHost(host)\" (click)=\"onHostClick(host, $event)\" (contextmenu)=\"onHostContextMenu(host, $event)\" (dblclick)=\"onHostDoubleClick(host, $event)\">\n          <input class=\"list-checkbox\" *ngIf=\"selectionMode\" type=\"checkbox\" [checked]=\"isHostSelected(host)\" (click)=\"toggleHostSelection(host, $event)\" (dblclick)=\"$event.stopPropagation()\"><span class=\"status-dot\" [attr.title]=\"getHostStatus(host) !== 'unknown' ? 'Status: ' + getHostStatus(host) : null\" [ngClass]=\"{'status-online': getHostStatus(host) === 'online', 'status-offline': getHostStatus(host) === 'offline', 'status-checking': getHostStatus(host) === 'checking'}\"></span><span class=\"icon\" [style.color]=\"getHostIconColor(host)\"><i [class]=\"getHostIcon(host)\"></i></span>\n          <div class=\"list-body\"><span class=\"list-title\"><span class=\"group-dot group-dot--inline\" *ngIf=\"!selectedGroup &amp;&amp; getHostGroupColor(host)\" [style.background]=\"getHostGroupColor(host)\" [title]=\"getHostGroup(host)?.name\"></span>{{ host.name }}</span><span class=\"list-sub\">{{ getHostDescription(host) }}</span><div class=\"host-tags\" *ngIf=\"getHostTagChips(host).length\"><span class=\"host-tag\" *ngFor=\"let c of getHostTagChips(host)\" [class.host-tag--group]=\"c.fromGroup\" [class.host-tag--match]=\"c.match\" [title]=\"c.fromGroup ? 'Tag from group ' + c.group : 'Tag'\"><i class=\"fas fa-folder\" *ngIf=\"c.fromGroup\"></i>{{ c.tag }}</span></div></div>\n          <div class=\"card-options\" ngbDropdown placement=\"bottom-end top-end\" (openChange)=\"submenuKey = null\">\n            <button class=\"btn-dots\" ngbDropdownToggle title=\"Actions\" aria-label=\"Actions\" (click)=\"$event.stopPropagation()\"><i class=\"fas fa-ellipsis-v\"></i></button>\n            <div class=\"dropdown-menu\" ngbDropdownMenu>\n              <button class=\"dropdown-item\" ngbDropdownItem (click)=\"connect(host); $event.stopPropagation()\"><i class=\"fas fa-play me-2\"></i>Connect</button>\n              <div class=\"dropdown-divider\"></div>\n              <button class=\"dropdown-item\" ngbDropdownItem (click)=\"duplicateHost(host, $event)\"><i class=\"fas fa-copy me-2\"></i>Duplicate</button><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canCopySshCommand(host)\" (click)=\"copySshCommands([host]); $event.stopPropagation()\"><i class=\"fas fa-terminal me-2\"></i>Copy SSH command</button>\n              <button class=\"cm-submenu-toggle\" type=\"button\" (click)=\"toggleSubmenu('move:' + host.id, $event)\" [attr.aria-expanded]=\"submenuKey === 'move:' + host.id\"><i class=\"fas fa-folder-open me-2\"></i>Move to{{ getMoveScope(host).length > 1 ? ' (' + getMoveScope(host).length + ')' : '' }}<i class=\"fas cm-submenu-chevron\" [class.fa-chevron-down]=\"submenuKey === 'move:' + host.id\" [class.fa-chevron-right]=\"submenuKey !== 'move:' + host.id\"></i></button><div class=\"cm-submenu\" *ngIf=\"submenuKey === 'move:' + host.id\"><button class=\"dropdown-item\" ngbDropdownItem *ngFor=\"let g of groupsByName\" [disabled]=\"isMoveTargetCurrent(host, g.id)\" [title]=\"g.name\" (click)=\"moveToGroup(host, g.id, $event)\"><i class=\"fas fa-folder me-2\"></i><span class=\"cm-submenu-label\">{{ g.name }}</span><i class=\"fas fa-check ms-auto\" *ngIf=\"isMoveTargetCurrent(host, g.id)\"></i></button><div class=\"cm-submenu-empty\" *ngIf=\"!groupsByName.length\">No groups</div><button class=\"dropdown-item\" ngbDropdownItem *ngIf=\"canMoveToNoGroup(host)\" (click)=\"moveToGroup(host, null, $event)\"><i class=\"fas fa-times-circle me-2\"></i>No group</button></div><button class=\"dropdown-item\" ngbDropdownItem (click)=\"editHost(host, $event)\"><i class=\"fas fa-pencil-alt me-2\"></i>Edit</button>\n              <button class=\"dropdown-item text-danger\" ngbDropdownItem (click)=\"deleteHost(host, $event)\"><i class=\"fas fa-trash me-2\"></i>Delete</button>\n            </div>\n          </div>\n        </div>\n      </div>\n      <div class=\"empty-state\" *ngIf=\"!groupHosts.length &amp;&amp; !searchQuery\"><i class=\"fas fa-server fa-2x mb-2\"></i>\n        <p>No hosts in this group</p>\n        <button class=\"btn-new mt-2\" (click)=\"addHost(selectedGroup.id)\"><i class=\"fas fa-plus me-1\"></i>Add Host</button>\n      </div>\n    </ng-container>\n  </div>\n</div>";
module.exports = __WEBPACK_NAMESPACE_OBJECT__;
});

// MODULE: ./src/components/groupEditor.component.html
var groupEditor_component_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {
const __WEBPACK_NAMESPACE_OBJECT__ = "\n<div class=\"modal-header\">\n  <h5 class=\"modal-title\"><i class=\"fas fa-folder me-2\"></i>{{ editMode ? 'Edit Group' : 'New Group' }}</h5>\n  <button class=\"btn modal-close\" type=\"button\" title=\"Close\" aria-label=\"Close\" (click)=\"cancel()\"><i class=\"fas fa-times\"></i></button>\n</div>\n<div class=\"modal-body\">\n  <form>\n    <div class=\"mb-3\">\n      <label class=\"form-label\">Group Name *</label>\n      <input class=\"form-control\" type=\"text\" [(ngModel)]=\"group.name\" name=\"groupName\" placeholder=\"e.g. Production Servers\" required autofocus>\n    </div>\n    <div class=\"mb-3\">\n      <label class=\"form-label\">Color</label>\n      <div class=\"d-flex flex-wrap align-items-center gap-2\" role=\"radiogroup\" aria-label=\"Group color\"><button class=\"btn p-0 d-inline-flex align-items-center justify-content-center\" type=\"button\" role=\"radio\" *ngFor=\"let c of palette\" [title]=\"c.label\" [attr.aria-label]=\"c.label\" [attr.aria-checked]=\"group.color === c.key\" (click)=\"group.color = c.key\" style=\"width:26px;height:26px;border-radius:50%;border:2px solid transparent\" [style.background]=\"c.css\" [style.border-color]=\"group.color === c.key ? 'var(--bs-body-color)' : 'transparent'\"><i class=\"fas fa-check\" style=\"font-size:.7rem;color:var(--bs-body-bg)\" *ngIf=\"group.color === c.key\"></i></button><button class=\"btn btn-sm btn-outline-secondary ms-1\" type=\"button\" role=\"radio\" [attr.aria-checked]=\"!isPaletteColor(group.color)\" [class.active]=\"!isPaletteColor(group.color)\" (click)=\"group.color = ''\">No color</button></div>\n    </div>\n    <div class=\"mb-3\">\n      <label class=\"form-label\">Tags<small style=\"color: color-mix(in srgb, var(--bs-body-color) 70%, transparent)\" class=\"ms-2\">(comma separated)</small></label>\n      <input class=\"form-control\" type=\"text\" [(ngModel)]=\"tagsText\" name=\"groupTags\" placeholder=\"prod, linux\">\n      <small style=\"color: color-mix(in srgb, var(--bs-body-color) 70%, transparent)\" class=\"d-block mt-1\">Every host in this group gets these tags in search (<code>tag:</code>), on top of its own tags.</small>\n    </div>\n  </form>\n</div>\n<div class=\"modal-footer\">\n  <button class=\"btn btn-secondary\" (click)=\"cancel()\">Cancel</button>\n  <button class=\"btn btn-primary\" (click)=\"save()\" [disabled]=\"!isValid\"><i class=\"fas fa-save me-1\"></i>{{ editMode ? 'Save' : 'Create Group' }}</button>\n</div>";
module.exports = __WEBPACK_NAMESPACE_OBJECT__;
});

// MODULE: ./src/components/hostEditor.component.html
var hostEditor_component_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {
const __WEBPACK_NAMESPACE_OBJECT__ = "\n<div class=\"modal-header\">\n  <h5 class=\"modal-title\"><i class=\"fas fa-server me-2\"></i>{{ bulkHosts.length > 1 ? 'Edit Credentials' : (editMode ? 'Edit Host' : 'Add New Host') }}</h5>\n  <button class=\"btn modal-close\" type=\"button\" title=\"Close\" aria-label=\"Close\" (click)=\"cancel()\"><i class=\"fas fa-times\"></i></button>\n</div>\n<div class=\"modal-body\">\n  <div class=\"alert alert-warning\" *ngIf=\"!vaultEnabled\"><i class=\"fas fa-exclamation-triangle me-2\"></i>Vault is not enabled, so passwords and private keys will not be saved.\n\n    Enable it in Settings → Vault.\n  </div>\n  <form>\n    <div class=\"alert alert-info\" *ngIf=\"bulkHosts.length > 1\"><i class=\"fas fa-layer-group me-2\"></i>Username and credentials will be applied to {{ bulkHosts.length }} selected SSH hosts. Other host fields stay unchanged.</div>\n    <div class=\"row g-3 mb-3\" *ngIf=\"bulkHosts.length > 1\">\n      <div class=\"col-12\">\n        <label class=\"form-label\">Username</label>\n        <input class=\"form-control\" type=\"text\" [(ngModel)]=\"host.username\" name=\"bulkHostUser\" [placeholder]=\"usernamePlaceholder\">\n      </div>\n    </div>\n    <div class=\"row g-3\" *ngIf=\"bulkHosts.length <= 1\">\n      <div class=\"col-12\">\n        <label class=\"form-label\">Name *</label>\n        <input class=\"form-control\" type=\"text\" [(ngModel)]=\"host.name\" name=\"hostName\" placeholder=\"e.g. Production Server\" required>\n      </div>\n      <div class=\"col-md-4\">\n        <label class=\"form-label\">Type *</label>\n        <select class=\"form-select\" [(ngModel)]=\"host.type\" name=\"hostType\" (ngModelChange)=\"onTypeChange()\">\n          <option *ngFor=\"let t of availableTypes\" [value]=\"t.id\">{{ t.label }}</option>\n        </select>\n      </div>\n      <div class=\"col-md-5\">\n        <label class=\"form-label\">{{ hostLabel }} *</label>\n        <input class=\"form-control\" type=\"text\" [(ngModel)]=\"host.host\" (ngModelChange)=\"refreshTabbyPassword()\" name=\"hostAddr\" [placeholder]=\"host.type === 'serial' ? 'COM3 or /dev/ttyUSB0' : '192.168.1.1'\" required>\n      </div>\n      <div class=\"col-md-3\">\n        <label class=\"form-label\">{{ portLabel }}</label>\n        <input class=\"form-control\" type=\"number\" [(ngModel)]=\"host.port\" (ngModelChange)=\"refreshTabbyPassword()\" name=\"hostPort\" min=\"1\">\n      </div>\n      <div class=\"col-12\">\n        <label class=\"form-label\">Username</label>\n        <input class=\"form-control\" type=\"text\" [(ngModel)]=\"host.username\" (ngModelChange)=\"refreshTabbyPassword()\" name=\"hostUser\" [placeholder]=\"usernamePlaceholder\">\n      </div>\n    </div>\n    <hr class=\"my-3\" *ngIf=\"host.type === 'ssh' && bulkHosts.length <= 1\">\n    <div class=\"row g-3\" *ngIf=\"host.type === 'ssh' && bulkHosts.length <= 1\"><div class=\"col-12\"><label class=\"form-label\">Connection Type</label><select class=\"form-select\" [ngModel]=\"host.jumpHost?.enabled ? 'jump' : 'direct'\" name=\"connectionMode\" (ngModelChange)=\"setJumpHostEnabled($event === 'jump')\"><option value=\"direct\">Direct connection</option><option value=\"jump\">Via Jump Host</option></select></div><ng-container *ngIf=\"host.jumpHost?.enabled\"><div class=\"col-12\"><label class=\"form-label\">Connect through<small class=\"jump-hint ms-2\">(in this order — the first one is reached first)</small></label><div class=\"jump-hop\" *ngFor=\"let hop of jumpHops; let i = index; let first = first; let last = last; trackBy: trackHop\"><div class=\"jump-hop-head\"><span class=\"jump-hop-num\" [title]=\"'Hop ' + (i + 1)\">{{ i + 1 }}</span><select class=\"form-select form-select-sm jump-hop-mode\" [(ngModel)]=\"hop.mode\" [name]=\"'hopMode' + i\" (ngModelChange)=\"onHopModeChange(hop)\"><option value=\"existing\">Host from the list</option><option value=\"manual\">Enter manually</option></select><select class=\"form-select form-select-sm jump-hop-host\" *ngIf=\"hop.mode === 'existing'\" [(ngModel)]=\"hop.hostId\" [name]=\"'hopHost' + i\"><option [ngValue]=\"null\">Select a host…</option><option *ngFor=\"let h of hopCandidates(hop)\" [ngValue]=\"h.id\">{{ h.name }} — {{ h.username || 'user' }}@{{ h.host }}{{ h.port && h.port !== 22 ? ':' + h.port : '' }}</option></select><span class=\"jump-hop-spacer\" *ngIf=\"hop.mode === 'manual'\"></span><div class=\"btn-group btn-group-sm jump-hop-actions\"><button class=\"btn btn-outline-secondary\" type=\"button\" title=\"Move up (reach it earlier)\" aria-label=\"Move up\" [disabled]=\"first\" (click)=\"moveJumpHop(i, -1)\"><i class=\"fas fa-arrow-up\"></i></button><button class=\"btn btn-outline-secondary\" type=\"button\" title=\"Move down (reach it later)\" aria-label=\"Move down\" [disabled]=\"last\" (click)=\"moveJumpHop(i, 1)\"><i class=\"fas fa-arrow-down\"></i></button><button class=\"btn btn-outline-danger\" type=\"button\" title=\"Remove this jump host\" aria-label=\"Remove jump host\" (click)=\"removeJumpHop(i)\"><i class=\"fas fa-times\"></i></button></div></div><div class=\"row g-2 mt-1\" *ngIf=\"hop.mode === 'manual'\"><div class=\"col-md-5\"><label class=\"form-label\">Host / IP *</label><input class=\"form-control form-control-sm\" type=\"text\" [(ngModel)]=\"hop.host\" [name]=\"'hopAddr' + i\" placeholder=\"bastion.example.com\"></div><div class=\"col-md-3\"><label class=\"form-label\">Port</label><input class=\"form-control form-control-sm\" type=\"number\" [(ngModel)]=\"hop.port\" [name]=\"'hopPort' + i\" min=\"1\" placeholder=\"22\"></div><div class=\"col-md-4\"><label class=\"form-label\">Username</label><input class=\"form-control form-control-sm\" type=\"text\" [(ngModel)]=\"hop.username\" [name]=\"'hopUser' + i\" placeholder=\"jumpuser\"></div><div class=\"col-md-5\"><label class=\"form-label\">Auth type</label><select class=\"form-select form-select-sm\" [(ngModel)]=\"hop.creds.authType\" [name]=\"'hopAuth' + i\"><option value=\"none\">None (ask at connect time)</option><option value=\"password\">Password</option><option value=\"privateKey\">Private Key</option><option value=\"agent\">Agent</option></select></div><div class=\"col-md-7\" *ngIf=\"hop.creds.authType === 'password'\"><label class=\"form-label\">Password</label><div class=\"input-group input-group-sm\"><input class=\"form-control\" [type]=\"hop.showPassword ? 'text' : 'password'\" [(ngModel)]=\"hop.creds.password\" [name]=\"'hopPassword' + i\" placeholder=\"Enter password\" [disabled]=\"!vaultEnabled\"><button class=\"btn btn-outline-secondary\" type=\"button\" (click)=\"hop.showPassword = !hop.showPassword\" [title]=\"hop.showPassword ? 'Hide password' : 'Show password'\"><i [class]=\"hop.showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'\"></i></button></div></div><ng-container *ngIf=\"hop.creds.authType === 'privateKey'\"><div class=\"col-md-7\"><label class=\"form-label\">Private key file</label><input class=\"form-control form-control-sm\" type=\"file\" [name]=\"'hopKey' + i\" (change)=\"onHopKeyFileChange(hop, $event)\" [disabled]=\"!vaultEnabled\" *ngIf=\"!hop.creds.privateKey\"><div class=\"input-group input-group-sm\" *ngIf=\"hop.creds.privateKey\"><input class=\"form-control\" type=\"text\" [value]=\"hop.creds.privateKey\" readonly><button class=\"btn btn-outline-secondary\" type=\"button\" title=\"Choose another key\" (click)=\"hop.creds.privateKey = undefined\"><i class=\"fas fa-times\"></i></button></div></div><div class=\"col-12\"><label class=\"form-label\">Passphrase</label><input class=\"form-control form-control-sm\" type=\"password\" [(ngModel)]=\"hop.creds.passphrase\" [name]=\"'hopPassphrase' + i\" placeholder=\"Leave empty if key has no passphrase\" [disabled]=\"!vaultEnabled\"></div></ng-container></div></div><button class=\"btn btn-sm btn-outline-primary mt-1\" type=\"button\" (click)=\"addJumpHop()\"><i class=\"fas fa-plus me-1\"></i>Add jump host</button></div><div class=\"col-12\"><div class=\"jump-chain\" title=\"Connection path: the first host is reached first\"><span class=\"jump-chain-you\"><i class=\"fas fa-laptop me-1\"></i>You</span><i class=\"fas fa-arrow-right\"></i><ng-container *ngFor=\"let hop of jumpChain.hops\"><span [class.jump-chain-hop--inline]=\"hop.inline\" [class.jump-chain-hop--inherited]=\"hop.inherited\">{{ hop.label }}</span><i class=\"fas fa-arrow-right\"></i></ng-container><span class=\"jump-chain-target\">{{ targetHostLabel }}</span></div><small class=\"text-warning d-block mt-1\" *ngIf=\"jumpChain.loop\"><i class=\"fas fa-exclamation-triangle me-1\"></i>Jump hosts point to each other in a loop at \"{{ jumpChain.loop }}\" — the chain stops there.</small><small class=\"jump-hint d-block mt-1\" *ngIf=\"jumpChain.inheritedFrom\"><i class=\"fas fa-info-circle me-1\"></i>Faded hops come from the jump host settings of \"{{ jumpChain.inheritedFrom }}\".</small></div></ng-container></div>\n    <hr class=\"my-3\">\n    <h6 class=\"mb-3\"><i class=\"fas fa-key me-2\"></i>Authentication<span class=\"badge bg-success ms-2\" *ngIf=\"vaultEnabled\">Encrypted</span><span class=\"badge bg-secondary ms-2\" *ngIf=\"!vaultEnabled\">Vault disabled</span></h6>\n    <div class=\"row g-3\" *ngIf=\"host.type === 'ssh'\">\n      <div class=\"col-12\">\n        <label class=\"form-label\">Auth type</label>\n        <select class=\"form-select\" [(ngModel)]=\"credentials.authType\" name=\"authType\">\n          <option value=\"none\">None (ask at connect time)</option>\n          <option value=\"password\">Password</option>\n          <option value=\"privateKey\">Private Key</option>\n          <option value=\"agent\">Agent</option>\n        </select>\n        <ng-container *ngIf=\"credentials.authType === 'none' && bulkHosts.length <= 1 && vaultEnabled && host.host && host.username\">\n          <small class=\"d-block mt-1\" style=\"color: color-mix(in srgb, var(--bs-body-color) 70%, transparent)\" *ngIf=\"tabbyPassword === 'host'\"><i class=\"fas fa-check-circle text-success me-1\"></i>Tabby has a saved password for {{ tabbyLoginLabel }} (Tabby's own password storage in the Vault) — Tabby uses it when you connect.<button class=\"btn btn-link btn-sm p-0 ms-2 align-baseline text-danger\" type=\"button\" title=\"Delete the password Tabby saved for this login\" (click)=\"forgetTabbyPassword()\">Forget</button></small>\n          <small class=\"d-block mt-1\" style=\"color: color-mix(in srgb, var(--bs-body-color) 70%, transparent)\" *ngIf=\"tabbyPassword === 'default'\"><i class=\"fas fa-check-circle text-success me-1\"></i>Tabby has a default password for user \"{{ host.username }}\" (Vault) — it is used when you connect.</small>\n          <small class=\"d-block mt-1\" style=\"color: color-mix(in srgb, var(--bs-body-color) 70%, transparent)\" *ngIf=\"tabbyPassword === null\"><i class=\"fas fa-info-circle me-1\"></i>No password saved in Tabby for {{ tabbyLoginLabel }}: Tabby asks when you connect. Tick \"Save password\" there to keep it.</small>\n        </ng-container>\n      </div>\n      <div class=\"col-12\" *ngIf=\"credentials.authType === 'password'\">\n        <label class=\"form-label\">Password</label>\n        <div class=\"input-group\">\n          <input class=\"form-control\" [type]=\"showPassword ? &quot;text&quot; : &quot;password&quot;\" [(ngModel)]=\"credentials.password\" name=\"hostPassword\" placeholder=\"Enter password\" [disabled]=\"!vaultEnabled\">\n          <button class=\"btn btn-outline-secondary\" type=\"button\" (click)=\"showPassword = !showPassword\" [title]=\"showPassword ? &quot;Hide password&quot; : &quot;Show password&quot;\"><i [class]=\"showPassword ? &quot;fas fa-eye-slash&quot; : &quot;fas fa-eye&quot;\"></i></button>\n        </div>\n      </div>\n      <ng-container *ngIf=\"credentials.authType === 'privateKey'\">\n        <div class=\"col-12\">\n          <label class=\"form-label\">Private Key File</label>\n          <input class=\"form-control\" type=\"file\" name=\"privateKeyFile\" (change)=\"onPrivateKeyFileChange($event)\" [disabled]=\"!vaultEnabled\" *ngIf=\"!credentials.privateKey\"><input class=\"form-control\" type=\"text\" value=\"Key loaded\" readonly *ngIf=\"credentials.privateKey\"><small style=\"color: color-mix(in srgb, var(--bs-body-color) 70%, transparent)\" class=\"mt-1 d-block\" *ngIf=\"credentials.privateKey\"><i class=\"fas fa-check-circle text-success me-1\"></i>Key loaded</small>\n        </div>\n        <div class=\"col-12\">\n          <label class=\"form-label\">Passphrase</label><small style=\"color: color-mix(in srgb, var(--bs-body-color) 70%, transparent)\" class=\"ms-2\">(optional)</small>\n          <div class=\"input-group\">\n            <input class=\"form-control\" [type]=\"showPassphrase ? &quot;text&quot; : &quot;password&quot;\" [(ngModel)]=\"credentials.passphrase\" name=\"hostPassphrase\" placeholder=\"Leave empty if key has no passphrase\" [disabled]=\"!vaultEnabled\">\n            <button class=\"btn btn-outline-secondary\" type=\"button\" (click)=\"showPassphrase = !showPassphrase\" [title]=\"showPassphrase ? &quot;Hide passphrase&quot; : &quot;Show passphrase&quot;\"><i [class]=\"showPassphrase ? &quot;fas fa-eye-slash&quot; : &quot;fas fa-eye&quot;\"></i></button>\n          </div>\n        </div>\n      </ng-container>\n    </div>\n    <div style=\"color: color-mix(in srgb, var(--bs-body-color) 70%, transparent)\" class=\"small\" *ngIf=\"host.type !== 'ssh'\"><i class=\"fas fa-info-circle me-1\"></i>Authentication applies to SSH only.</div>\n    <hr class=\"my-3\" *ngIf=\"bulkHosts.length <= 1\">\n    <div class=\"row g-3\" *ngIf=\"bulkHosts.length <= 1\">\n      <div class=\"col-md-6\">\n        <label class=\"form-label\">Group</label>\n        <select class=\"form-select\" [(ngModel)]=\"host.groupId\" name=\"hostGroup\">\n          <option [ngValue]=\"null\">— No group —</option>\n          <option *ngFor=\"let g of groups\" [ngValue]=\"g.id\">{{ g.name }}</option>\n        </select>\n      </div>\n      <div class=\"col-md-6\">\n        <label class=\"form-label\">Tags<small style=\"color: color-mix(in srgb, var(--bs-body-color) 70%, transparent)\" class=\"ms-2\">(comma separated)</small></label>\n        <input class=\"form-control\" type=\"text\" [(ngModel)]=\"tagsText\" name=\"hostTags\" placeholder=\"production, linux, web\">\n        <small style=\"color: color-mix(in srgb, var(--bs-body-color) 70%, transparent)\" class=\"d-block mt-1\" *ngIf=\"groupTags.length\"><i class=\"fas fa-folder me-1\"></i>From group: {{ groupTags.join(', ') }}</small>\n      </div>\n      <div class=\"col-12\">\n        <label class=\"form-label\">Notes</label>\n        <textarea class=\"form-control\" rows=\"2\" [(ngModel)]=\"host.notes\" name=\"hostNotes\" placeholder=\"Optional notes...\"></textarea>\n      </div>\n    </div>\n  </form>\n</div>\n<div class=\"modal-footer\">\n  <button class=\"btn btn-secondary\" (click)=\"cancel()\">Cancel</button>\n  <button class=\"btn btn-primary\" (click)=\"save()\" [disabled]=\"!isValid\"><i class=\"fas fa-save me-1\"></i>{{ bulkHosts.length > 1 ? 'Apply Credentials' : (editMode ? 'Save Changes' : 'Add Host') }}</button>\n</div>";
module.exports = __WEBPACK_NAMESPACE_OBJECT__;
});

// MODULE: ./src/components/multiExecTab.component.html
var multiExecTab_component_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {
const __WEBPACK_NAMESPACE_OBJECT__ = "\n<div class=\"me-layout\" (dragover)=\"onLayoutDragOver($event)\" (dragleave)=\"onLayoutDragLeave($event)\" (drop)=\"onLayoutDrop($event)\" [class.me-layout--drag-over]=\"isDragOver\">\n  <!-- Loading state-->\n  <div class=\"me-loading\" *ngIf=\"isConnecting\"><i class=\"fas fa-circle-notch fa-spin fa-2x mb-3\"></i>\n    <p>Connecting to {{ hosts.length }} host{{ hosts.length !== 1 ? 's' : '' }}...</p>\n  </div>\n  <!-- Drop hint when no panes-->\n  <div class=\"me-drop-hint\" *ngIf=\"!isConnecting &amp;&amp; panes.length === 0\"><i class=\"fas fa-arrow-down fa-2x mb-2\"></i>\n    <p>Drop a host here or use Add button below</p>\n  </div>\n  <!-- Drag over overlay-->\n  <div class=\"me-drag-overlay\" *ngIf=\"isDragOver\"><i class=\"fas fa-plus-circle me-2\"></i>Drop to add host</div>\n  <!-- Panes grid-->\n  <div class=\"me-panes\" *ngIf=\"!isConnecting &amp;&amp; panes.length &gt; 0\" [ngStyle]=\"gridStyle\">\n    <div class=\"me-pane\" *ngFor=\"let pane of panes; let i = index; trackBy: trackByPane\" [class.me-pane--active]=\"isTarget(pane.host)\" [class.me-pane--drag-over]=\"dragOverPaneIndex === i\" (dragover)=\"onPaneDragOver($event, i)\" (dragleave)=\"onPaneDragLeave()\" (drop)=\"onPaneDrop($event, i)\">\n      <div class=\"me-pane-header\" draggable=\"true\" (dragstart)=\"onPaneHeaderDragStart($event, i)\" (dragend)=\"onPaneDragEnd()\" ngbTooltip=\"Drag to reorder\" [openDelay]=\"40\" container=\"body\"><i class=\"me-1\" [class]=\"getHostIcon(pane.host)\"></i><span class=\"me-pane-title\">{{ pane.host.name }}</span>\n        <button class=\"me-pane-close\" (mousedown)=\"$event.stopPropagation()\" (click)=\"$event.stopPropagation(); removePane(pane)\" ngbTooltip=\"Remove host\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-times\"></i></button>\n      </div>\n      <div class=\"me-pane-body\" #paneBody></div>\n    </div>\n  </div>\n  <!-- Command bar-->\n  <div class=\"me-cmdbar\" *ngIf=\"!isConnecting\">\n    <div class=\"me-broadcast-row\" #broadcastCapture tabindex=\"0\" (keydown)=\"onBroadcastKeyDown($event)\" (contextmenu)=\"onBroadcastContextMenu($event)\" (focus)=\"broadcastFocused = true\" (blur)=\"broadcastFocused = false\" [class.me-broadcast-row--active]=\"broadcastFocused &amp;&amp; targetIds.size &gt; 0\" [class.me-broadcast-row--empty]=\"targetIds.size === 0\"><i class=\"fas fa-keyboard me-broadcast-icon\"></i><span class=\"me-broadcast-hint\" *ngIf=\"targetIds.size === 0\">Select targets below...</span><span class=\"me-broadcast-hint\" *ngIf=\"targetIds.size &gt; 0 &amp;&amp; !broadcastFocused\">Click to broadcast to {{ targetIds.size }} terminal{{ targetIds.size !== 1 ? 's' : '' }}...</span><span class=\"me-broadcast-typing\" *ngIf=\"targetIds.size &gt; 0 &amp;&amp; broadcastFocused\">Broadcasting to {{ targetIds.size }} terminal{{ targetIds.size !== 1 ? 's' : '' }}<span class=\"me-broadcast-cursor\">▌</span></span></div>\n    <div class=\"me-cmdbar-top\"><span class=\"me-cmdbar-label\"><i class=\"fas fa-broadcast-tower me-1\"></i>Broadcast</span>\n      <div class=\"me-chips\">\n        <div class=\"me-chip-wrap\" *ngFor=\"let pane of panes; trackBy: trackByPane\">\n          <button class=\"me-chip\" [class.me-chip--on]=\"isTarget(pane.host)\" (click)=\"toggleTarget(pane.host)\"><i class=\"fas fa-check me-1\" *ngIf=\"isTarget(pane.host)\"></i><span class=\"me-group-dot\" *ngIf=\"getHostGroupColor(pane.host)\" [style.background]=\"getHostGroupColor(pane.host)\" [title]=\"getHostGroupName(pane.host)\"></span>{{ pane.host.name }}</button>\n          <button class=\"me-chip-remove\" (mousedown)=\"$event.stopPropagation()\" (click)=\"$event.stopPropagation(); removePane(pane)\" title=\"Remove host\" aria-label=\"Remove host\"><i class=\"fas fa-times\"></i></button>\n        </div>\n      </div>\n      <div class=\"ms-auto d-flex gap-1\">\n        <button class=\"me-btn\" (click)=\"toggleToolbar()\" [ngbTooltip]=\"toolbarPinned ? &quot;Hide toolbar&quot; : &quot;Show toolbar&quot;\" [openDelay]=\"40\" container=\"body\"><i class=\"fas fa-thumbtack me-1\"></i>{{ toolbarPinned ? 'Unpin' : 'Pin' }}</button>\n        <button class=\"me-btn\" (click)=\"selectAll()\">All</button>\n        <button class=\"me-btn\" (click)=\"deselectAll()\">None</button>\n        <div class=\"me-addhost-wrap\">\n          <div class=\"me-addhost-input-wrap\"><i class=\"fas fa-plus me-addhost-icon\"></i>\n            <input class=\"me-addhost-input\" type=\"text\" placeholder=\"Add host...\" [(ngModel)]=\"addHostQuery\" (focus)=\"addHostFocused = true\" (blur)=\"onAddHostBlur()\" (keydown)=\"onAddHostKeyDown($event)\"><i class=\"fas fa-times me-addhost-clear\" *ngIf=\"addHostQuery\" (mousedown)=\"$event.preventDefault()\" (click)=\"addHostQuery = &quot;&quot;; addHostFocused = true\"></i>\n          </div>\n          <div class=\"me-addhost-results\" *ngIf=\"addHostFocused &amp;&amp; addHostQuery\">\n            <button class=\"me-addhost-item\" *ngFor=\"let h of addHostResults; let i = index\" [class.me-addhost-item--active]=\"i === addHostHighlightIndex\" (mousedown)=\"$event.preventDefault()\" (click)=\"selectAddHost(h)\"><i class=\"me-2\" [class]=\"getHostIcon(h)\"></i>{{ h.name }}</button>\n            <div class=\"me-addhost-empty\" *ngIf=\"addHostResults.length === 0\">No matches</div>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>";
module.exports = __WEBPACK_NAMESPACE_OBJECT__;
});

// EXTERNAL MODULE: external "net"
var external_net_namespaceFn = () => {
	return __webpack_require__(403);
};

;// ./node_modules/tslib/tslib.es6.mjs
/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */

var extendStatics = function(d, b) {
  extendStatics = Object.setPrototypeOf ||
      ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
      function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
  return extendStatics(d, b);
};

function __extends(d, b) {
  if (typeof b !== "function" && b !== null)
      throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
  extendStatics(d, b);
  function __() { this.constructor = d; }
  d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}

var __assign = function() {
  __assign = Object.assign || function __assign(t) {
      for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
      }
      return t;
  }
  return __assign.apply(this, arguments);
}

function __rest(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
      t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
          if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
              t[p[i]] = s[p[i]];
      }
  return t;
}

function __decorate(decorators, target, key, desc) {
  var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
}

function __param(paramIndex, decorator) {
  return function (target, key) { decorator(target, key, paramIndex); }
}

function __esDecorate(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
  function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
  var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
  var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
  var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
  var _, done = false;
  for (var i = decorators.length - 1; i >= 0; i--) {
      var context = {};
      for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
      for (var p in contextIn.access) context.access[p] = contextIn.access[p];
      context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
      var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
      if (kind === "accessor") {
          if (result === void 0) continue;
          if (result === null || typeof result !== "object") throw new TypeError("Object expected");
          if (_ = accept(result.get)) descriptor.get = _;
          if (_ = accept(result.set)) descriptor.set = _;
          if (_ = accept(result.init)) initializers.unshift(_);
      }
      else if (_ = accept(result)) {
          if (kind === "field") initializers.unshift(_);
          else descriptor[key] = _;
      }
  }
  if (target) Object.defineProperty(target, contextIn.name, descriptor);
  done = true;
};

function __runInitializers(thisArg, initializers, value) {
  var useValue = arguments.length > 2;
  for (var i = 0; i < initializers.length; i++) {
      value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
  }
  return useValue ? value : void 0;
};

function __propKey(x) {
  return typeof x === "symbol" ? x : "".concat(x);
};

function __setFunctionName(f, name, prefix) {
  if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
  return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};

function __metadata(metadataKey, metadataValue) {
  if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
}

function __awaiter(thisArg, _arguments, P, generator) {
  function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
  return new (P || (P = Promise))(function (resolve, reject) {
      function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
      function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
      function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
}

function __generator(thisArg, body) {
  var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
  function verb(n) { return function (v) { return step([n, v]); }; }
  function step(op) {
      if (f) throw new TypeError("Generator is already executing.");
      while (g && (g = 0, op[0] && (_ = 0)), _) try {
          if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
          if (y = 0, t) op = [op[0] & 2, t.value];
          switch (op[0]) {
              case 0: case 1: t = op; break;
              case 4: _.label++; return { value: op[1], done: false };
              case 5: _.label++; y = op[1]; op = [0]; continue;
              case 7: op = _.ops.pop(); _.trys.pop(); continue;
              default:
                  if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                  if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                  if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                  if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                  if (t[2]) _.ops.pop();
                  _.trys.pop(); continue;
          }
          op = body.call(thisArg, _);
      } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
      if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
  }
}

var __createBinding = Object.create ? (function(o, m, k, k2) {
  if (k2 === undefined) k2 = k;
  var desc = Object.getOwnPropertyDescriptor(m, k);
  if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
  }
  Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
  if (k2 === undefined) k2 = k;
  o[k2] = m[k];
});

function __exportStar(m, o) {
  for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(o, p)) __createBinding(o, m, p);
}

function __values(o) {
  var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
  if (m) return m.call(o);
  if (o && typeof o.length === "number") return {
      next: function () {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
      }
  };
  throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
}

function __read(o, n) {
  var m = typeof Symbol === "function" && o[Symbol.iterator];
  if (!m) return o;
  var i = m.call(o), r, ar = [], e;
  try {
      while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
  }
  catch (error) { e = { error: error }; }
  finally {
      try {
          if (r && !r.done && (m = i["return"])) m.call(i);
      }
      finally { if (e) throw e.error; }
  }
  return ar;
}

/** @deprecated */
function __spread() {
  for (var ar = [], i = 0; i < arguments.length; i++)
      ar = ar.concat(__read(arguments[i]));
  return ar;
}

/** @deprecated */
function __spreadArrays() {
  for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
  for (var r = Array(s), k = 0, i = 0; i < il; i++)
      for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
          r[k] = a[j];
  return r;
}

function __spreadArray(to, from, pack) {
  if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
      if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
      }
  }
  return to.concat(ar || Array.prototype.slice.call(from));
}

function __await(v) {
  return this instanceof __await ? (this.v = v, this) : new __await(v);
}

function __asyncGenerator(thisArg, _arguments, generator) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var g = generator.apply(thisArg, _arguments || []), i, q = [];
  return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () { return this; }, i;
  function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
  function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
  function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
  function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
  function fulfill(value) { resume("next", value); }
  function reject(value) { resume("throw", value); }
  function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
}

function __asyncDelegator(o) {
  var i, p;
  return i = {}, verb("next"), verb("throw", function (e) { throw e; }), verb("return"), i[Symbol.iterator] = function () { return this; }, i;
  function verb(n, f) { i[n] = o[n] ? function (v) { return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v; } : f; }
}

function __asyncValues(o) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var m = o[Symbol.asyncIterator], i;
  return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
  function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
  function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
}

function __makeTemplateObject(cooked, raw) {
  if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
  return cooked;
};

var __setModuleDefault = Object.create ? (function(o, v) {
  Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
  o["default"] = v;
};

var ownKeys = function(o) {
  ownKeys = Object.getOwnPropertyNames || function (o) {
    var ar = [];
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
    return ar;
  };
  return ownKeys(o);
};

function __importStar(mod) {
  if (mod && mod.__esModule) return mod;
  var result = {};
  if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
  __setModuleDefault(result, mod);
  return result;
}

function __importDefault(mod) {
  return (mod && mod.__esModule) ? mod : { default: mod };
}

function __classPrivateFieldGet(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}

function __classPrivateFieldSet(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
}

function __classPrivateFieldIn(state, receiver) {
  if (receiver === null || (typeof receiver !== "object" && typeof receiver !== "function")) throw new TypeError("Cannot use 'in' operator on non-object");
  return typeof state === "function" ? receiver === state : state.has(receiver);
}

function __addDisposableResource(env, value, async) {
  if (value !== null && value !== void 0) {
    if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
    var dispose, inner;
    if (async) {
      if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
      dispose = value[Symbol.asyncDispose];
    }
    if (dispose === void 0) {
      if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
      dispose = value[Symbol.dispose];
      if (async) inner = dispose;
    }
    if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
    if (inner) dispose = function() { try { inner.call(this); } catch (e) { return Promise.reject(e); } };
    env.stack.push({ value: value, dispose: dispose, async: async });
  }
  else if (async) {
    env.stack.push({ async: true });
  }
  return value;
}

var _SuppressedError = (/* unused pure expression or super */ null && (typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
  var e = new Error(message);
  return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
}));

function __disposeResources(env) {
  function fail(e) {
    env.error = env.hasError ? new _SuppressedError(e, env.error, "An error was suppressed during disposal.") : e;
    env.hasError = true;
  }
  var r, s = 0;
  function next() {
    while (r = env.stack.pop()) {
      try {
        if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
        if (r.dispose) {
          var result = r.dispose.call(r.value);
          if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e) { fail(e); return next(); });
        }
        else s |= 1;
      }
      catch (e) {
        fail(e);
      }
    }
    if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
    if (env.hasError) throw env.error;
  }
  return next();
}

function __rewriteRelativeImportExtension(path, preserveJsx, extraExtensions, ignoreCase) {
  if (typeof path === "string" && /^\.\.?\//.test(path)) {
      if (extraExtensions) {
          for (var extension in extraExtensions) {
              var suffix = path.slice(-extension.length);
              if (suffix === extension || ignoreCase && suffix.toLowerCase() === extension.toLowerCase()) {
                  var output = extraExtensions[extension];
                  return output === extension ? path : path.slice(0, -extension.length) + output;
              }
          }
      }
      return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function (m, tsx, d, ext, cm) {
          return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : (d + ext + "." + cm.toLowerCase() + "js");
      });
  }
  return path;
}

/* harmony default export */ const tslib_es6 = ((/* unused pure expression or super */ null && ({
  __extends,
  __assign,
  __rest,
  __decorate,
  __param,
  __esDecorate,
  __runInitializers,
  __propKey,
  __setFunctionName,
  __metadata,
  __awaiter,
  __generator,
  __createBinding,
  __exportStar,
  __values,
  __read,
  __spread,
  __spreadArrays,
  __spreadArray,
  __await,
  __asyncGenerator,
  __asyncDelegator,
  __asyncValues,
  __makeTemplateObject,
  __importStar,
  __importDefault,
  __classPrivateFieldGet,
  __classPrivateFieldSet,
  __classPrivateFieldIn,
  __addDisposableResource,
  __disposeResources,
  __rewriteRelativeImportExtension,
})));

// EXTERNAL MODULE: external "@angular/core"
var core_ = __webpack_require__(860);
// EXTERNAL MODULE: external "@angular/common"
var common_ = __webpack_require__(358);
// EXTERNAL MODULE: external "@angular/forms"
var forms_ = __webpack_require__(182);
// EXTERNAL MODULE: external "@ng-bootstrap/ng-bootstrap"
var ng_bootstrap_ = __webpack_require__(765);
// EXTERNAL MODULE: external "tabby-core"
var external_tabby_core_ = __webpack_require__(650);
var external_tabby_core_default = /*#__PURE__*/__webpack_require__.n(external_tabby_core_);
;// external "crypto"
const external_crypto_namespaceObject = require("crypto");
var external_crypto_default = /*#__PURE__*/__webpack_require__.n(external_crypto_namespaceObject);
;// ./node_modules/uuid/dist/esm-node/native.js

/* harmony default export */ const esm_node_native = ({
  randomUUID: (external_crypto_default()).randomUUID
});
;// ./node_modules/uuid/dist/esm-node/rng.js

const rnds8Pool = new Uint8Array(256); // # of random values to pre-allocate

let poolPtr = rnds8Pool.length;
function rng() {
  if (poolPtr > rnds8Pool.length - 16) {
    external_crypto_default().randomFillSync(rnds8Pool);
    poolPtr = 0;
  }

  return rnds8Pool.slice(poolPtr, poolPtr += 16);
}
;// ./node_modules/uuid/dist/esm-node/stringify.js
/* unused harmony import specifier */ var validate;

/**
 * Convert array of 16 byte values to UUID string format of the form:
 * XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
 */

const byteToHex = [];

for (let i = 0; i < 256; ++i) {
  byteToHex.push((i + 0x100).toString(16).slice(1));
}

function unsafeStringify(arr, offset = 0) {
  // Note: Be careful editing this code!  It's been tuned for performance
  // and works in ways you may not expect. See https://github.com/uuidjs/uuid/pull/434
  return byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + '-' + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + '-' + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + '-' + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + '-' + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]];
}

function stringify(arr, offset = 0) {
  const uuid = unsafeStringify(arr, offset); // Consistency check for valid UUID.  If this throws, it's likely due to one
  // of the following:
  // - One or more input array values don't map to a hex octet (leading to
  // "undefined" in the uuid)
  // - Invalid input values for the RFC `version` or `variant` fields

  if (!validate(uuid)) {
    throw TypeError('Stringified UUID is invalid');
  }

  return uuid;
}

/* harmony default export */ const esm_node_stringify = ((/* unused pure expression or super */ null && (stringify)));
;// ./node_modules/uuid/dist/esm-node/v4.js




function v4(options, buf, offset) {
  if (esm_node_native.randomUUID && !buf && !options) {
    return esm_node_native.randomUUID();
  }

  options = options || {};
  const rnds = options.random || (options.rng || rng)(); // Per 4.4, set bits for version and `clock_seq_hi_and_reserved`

  rnds[6] = rnds[6] & 0x0f | 0x40;
  rnds[8] = rnds[8] & 0x3f | 0x80; // Copy bytes to buffer, if provided

  if (buf) {
    offset = offset || 0;

    for (let i = 0; i < 16; ++i) {
      buf[offset + i] = rnds[i];
    }

    return buf;
  }

  return unsafeStringify(rnds);
}

/* harmony default export */ const esm_node_v4 = (v4);
;// ./src/jumpChain.ts
/**
 * Resolves the jump host of `owner`. Returns null when `owner` has no jump host.
 * `visited` holds the ids already in the chain (start it with the target host id); it is updated.
 * A node with an empty address is returned as is: connecting stops there, the editor shows a placeholder.
 */
function resolveJumpStep(owner, hosts, visited) {
    var _a, _b, _c, _d, _e;
    const jump = owner.jumpHost;
    if (!(jump === null || jump === void 0 ? void 0 : jump.enabled))
        return null;
    const mode = (_a = jump.mode) !== null && _a !== void 0 ? _a : (jump.hostId ? 'existing' : 'manual');
    if (mode === 'existing' && (jump.hostId || !jump.host)) {
        if (!jump.hostId)
            return { kind: 'unselected' };
        const existing = hosts.find(h => h.id === jump.hostId && h.type === 'ssh');
        if (!existing)
            return { kind: 'missing', hostId: jump.hostId };
        if (visited.has(existing.id))
            return { kind: 'loop', host: existing };
        visited.add(existing.id);
        if ((_b = jump.next) === null || _b === void 0 ? void 0 : _b.enabled) {
            const node = Object.assign(Object.assign({}, existing), { id: `${existing.id}@${owner.id}`, jumpHost: jump.next });
            visited.add(node.id);
            return { kind: 'hop', node, existing, ownList: true };
        }
        return { kind: 'hop', node: existing, existing, ownList: false };
    }
    const node = {
        id: `inline:${owner.id}`,
        type: 'ssh',
        name: jump.name || jump.host || 'Jump Host',
        host: (_c = jump.host) !== null && _c !== void 0 ? _c : '',
        port: (_d = jump.port) !== null && _d !== void 0 ? _d : 22,
        username: (_e = jump.username) !== null && _e !== void 0 ? _e : '',
        jumpHost: jump.next,
    };
    visited.add(node.id);
    return { kind: 'hop', node, existing: null, ownList: false };
}
/**
 * The jump hosts of `host` in connection order (the first one is connected to first), as `user@host:port`.
 * Same rules as connecting; stops where the chain breaks (not picked, not found, loop, empty address).
 */
function describeJumpHops(host, hosts) {
    const hops = [];
    const visited = new Set([host.id]);
    const label = (h) => `${h.username ? `${h.username}@` : ''}${h.host}${h.port && Number(h.port) !== 22 ? `:${h.port}` : ''}`;
    const collect = (h) => {
        const step = resolveJumpStep(h, hosts, visited);
        if ((step === null || step === void 0 ? void 0 : step.kind) !== 'hop' || !step.node.host)
            return;
        collect(step.node);
        hops.push(label(step.node));
    };
    collect(host);
    return hops;
}
/**
 * Hosts left after deleting `removedIds` whose jump host chain then breaks because it goes
 * through one of the deleted hosts (directly or through a jump host's own jump host).
 * A chain that was already broken before is not counted.
 */
function hostsLosingJumpHost(hosts, removedIds) {
    const remaining = hosts.filter(h => !removedIds.has(h.id));
    const brokenBy = (host) => {
        const visited = new Set([host.id]);
        let current = host;
        for (;;) {
            const step = resolveJumpStep(current, remaining, visited);
            if (!step)
                return null;
            if (step.kind === 'missing')
                return step.hostId;
            if (step.kind !== 'hop')
                return null;
            current = step.node;
        }
    };
    return remaining.filter(h => {
        const missing = brokenBy(h);
        return missing !== null && removedIds.has(missing);
    });
}
/**
 * `ssh …` command for the host, with `-J hop1,hop2` for jump hosts. Returns null when a value
 * would do more than intended once pasted into a terminal (see below). Never includes credentials.
 */
function buildSshCommand(host, hosts) {
    // Команда вставляется в терминал (bash/zsh или PowerShell), поэтому значения хоста не должны
    // выполнять лишнего: перевод строки, ' и метасимволы cmd.exe (& | < > ^) не копируем вовсе,
    // ведущий "-" в адресе/пользователе (подстановка опций ssh) тоже; обычные значения — как есть,
    // прочие — в одинарных кавычках (POSIX; в PowerShell одинарные кавычки тоже буквальные).
    // eslint-disable-next-line no-control-regex
    const isUnsafe = (v) => /[\u0000-\u001f\u007f'&|<>^]/.test(v);
    const quote = (v) => /^[A-Za-z0-9_./][A-Za-z0-9._%+:@\/-]*$/.test(v) ? v : `'${v.replace(/'/g, `'\\''`)}'`;
    if (host.type !== 'ssh' || !host.host) {
        const kind = String(host.type || 'host');
        const target = String(host.host || host.name || '');
        if (isUnsafe(kind) || isUnsafe(target))
            return null;
        return `${quote(kind)}:${target ? quote(target) : ''}`;
    }
    const addr = String(host.host);
    const user = host.username ? String(host.username) : '';
    if (isUnsafe(addr) || isUnsafe(user) || /^\s*-/.test(addr) || /^\s*-/.test(user))
        return null;
    const validPort = (p) => { const n = Number(p); return Number.isInteger(n) && n >= 1 && n <= 65535 ? n : null; };
    // Цепочка jump host — те же правила, что при подключении (resolveJumpStep);
    // цикл / не найден / пустой адрес — цепочка обрывается, как при подключении
    const hops = [];
    const visited = new Set([host.id]);
    const collectHops = (h) => {
        const step = resolveJumpStep(h, hosts, visited);
        if ((step === null || step === void 0 ? void 0 : step.kind) !== 'hop' || !step.node.host)
            return true;
        const jh = step.node;
        if (!collectHops(jh))
            return false;
        const jAddr = String(jh.host);
        const jUser = jh.username ? String(jh.username) : '';
        if (isUnsafe(jAddr) || isUnsafe(jUser) || /^\s*-/.test(jAddr) || /^\s*-/.test(jUser) || /,/.test(jAddr + jUser))
            return false;
        const jPort = validPort(jh.port);
        const jHost = jAddr.includes(':') ? `[${jAddr}]` : jAddr;
        hops.push(`${jUser ? `${jUser}@` : ''}${jHost}${jPort && jPort !== 22 ? `:${jPort}` : ''}`);
        return true;
    };
    if (!collectHops(host))
        return null;
    const jumpArg = hops.length ? ` -J ${quote(hops.join(','))}` : '';
    const port = validPort(host.port);
    const portArg = port && port !== 22 ? ` -p ${port}` : '';
    return `ssh${jumpArg} ${user ? `${quote(user)}@` : ''}${quote(addr)}${portArg}`;
}

;// ./src/importMerge.ts
/**
 * What to add for the imported file: throws on a broken file (then nothing is changed).
 * Groups with an existing name and identical hosts are skipped; every new host and group gets
 * a new id from `newId`; jump host links and group links are moved to the new ids.
 */
function planImport(json, existingGroups, existingHosts, newId) {
    const data = JSON.parse(json);
    // validate the whole file before changing anything, so a broken file imports nothing
    if (!data || typeof data !== 'object')
        throw new Error('Invalid file');
    if (data.groups !== undefined && !Array.isArray(data.groups))
        throw new Error('Invalid file');
    if (data.hosts !== undefined && !Array.isArray(data.hosts))
        throw new Error('Invalid file');
    const groups = Array.isArray(data.groups) ? data.groups.filter((g) => g && typeof g === 'object' && typeof g.name === 'string') : [];
    const hosts = Array.isArray(data.hosts)
        ? data.hosts.filter((h) => h && typeof h === 'object' && !h.deleted && !h._deleted && typeof h.name === 'string')
        : [];
    const knownGroups = [...existingGroups];
    const addGroups = [];
    let groupsSkipped = 0;
    let hostsSkipped = 0;
    // groups: one with the same name already exists → use it instead of creating a copy
    const groupIdMap = new Map();
    for (const g of groups) {
        const same = knownGroups.find(x => x.name.trim().toLowerCase() === g.name.trim().toLowerCase());
        if (same) {
            if (g.id)
                groupIdMap.set(g.id, same.id);
            groupsSkipped++;
            continue;
        }
        const id = newId();
        if (g.id && !groupIdMap.has(g.id))
            groupIdMap.set(g.id, id);
        const group = Object.assign(Object.assign({}, g), { id });
        addGroups.push(group);
        knownGroups.push(group);
    }
    // hosts: an identical host already exists → skip it (re-importing a backup adds nothing);
    // every imported host gets its own new id, even if the file repeats an id
    const key = (h) => { var _a, _b; return [h.type, h.name, h.host, (_a = h.port) !== null && _a !== void 0 ? _a : '', (_b = h.username) !== null && _b !== void 0 ? _b : ''].map(v => String(v !== null && v !== void 0 ? v : '').trim().toLowerCase()).join('\u0000'); };
    const existingByKey = new Map(existingHosts.map(h => [key(h), h]));
    const hostIdMap = new Map();
    const plan = [];
    for (const h of hosts) {
        const same = existingByKey.get(key(h));
        if (same) {
            if (h.id && !hostIdMap.has(h.id))
                hostIdMap.set(h.id, same.id);
            hostsSkipped++;
            continue;
        }
        const id = newId();
        if (h.id && !hostIdMap.has(h.id))
            hostIdMap.set(h.id, id);
        plan.push({ host: h, id });
        existingByKey.set(key(h), Object.assign(Object.assign({}, h), { id }));
    }
    const remapJump = (jump, depth = 0) => {
        if (!jump || typeof jump !== 'object' || depth > 16)
            return undefined;
        const copy = Object.assign({}, jump);
        if (copy.hostId && hostIdMap.has(copy.hostId))
            copy.hostId = hostIdMap.get(copy.hostId);
        if (copy.next)
            copy.next = remapJump(copy.next, depth + 1);
        return copy;
    };
    const addHosts = plan.map(({ host: h, id }) => {
        var _a;
        const imported = Object.assign(Object.assign({}, h), { id, groupId: h.groupId ? ((_a = groupIdMap.get(h.groupId)) !== null && _a !== void 0 ? _a : null) : null, jumpHost: remapJump(h.jumpHost), lastConnected: undefined, hasCredentials: false });
        // the plugin never sets profileId itself: from a file it could point a host at any Tabby profile
        delete imported.profileId;
        return imported;
    });
    return {
        groups: addGroups,
        hosts: addHosts,
        groupsAdded: addGroups.length,
        hostsAdded: addHosts.length,
        groupsSkipped,
        hostsSkipped,
    };
}

;// ./src/reorder.ts
/** Order of items with ids (groups on the home tab) — no Angular / Tabby imports */
/**
 * Moves the item `draggedId` next to `targetId`: after the target when it comes from above,
 * before the target when it comes from below — so a drop on the last item makes it last.
 * Returns a new array; unknown ids or a drop on itself return the list unchanged.
 */
function moveNextTo(items, draggedId, targetId) {
    const from = items.findIndex(i => i.id === draggedId);
    const to = items.findIndex(i => i.id === targetId);
    if (from === -1 || to === -1 || from === to)
        return items;
    const result = [...items];
    const [dragged] = result.splice(from, 1);
    const target = result.findIndex(i => i.id === targetId);
    result.splice(from < to ? target + 1 : target, 0, dragged);
    return result;
}
/**
 * The item `visible` shows next to `id` in `direction` (-1 = up, 1 = down), or null at the edge.
 * `visible` is the list the user sees (it may be filtered by search), in the stored order.
 */
function neighbourId(visible, id, direction) {
    var _a, _b;
    const idx = visible.findIndex(i => i.id === id);
    if (idx === -1)
        return null;
    return (_b = (_a = visible[idx + direction]) === null || _a === void 0 ? void 0 : _a.id) !== null && _b !== void 0 ? _b : null;
}

;// ./src/groupColors.ts
// Group color palette. Used by the components and by ConnectionManagerService (tab color), so it lives
// outside the components (the group editor imports the service — importing it back would be a cycle).
// Палитра цветов групп: в group.color хранится ключ палитры; оттенок подстраивается
// под тему смешиванием с цветом текста темы. Пустое / неизвестное значение = без цвета.
const CM_GROUP_PALETTE = [
    { key: 'blue', label: 'Blue', base: '#3b82f6' },
    { key: 'teal', label: 'Teal', base: '#0d9488' },
    { key: 'red', label: 'Red', base: '#ef4444' },
    { key: 'amber', label: 'Amber', base: '#d97706' },
    { key: 'purple', label: 'Purple', base: '#a855f7' },
    { key: 'pink', label: 'Pink', base: '#ec4899' },
    { key: 'green', label: 'Green', base: '#16a34a' },
    { key: 'gray', label: 'Gray', base: '#8b93a1' },
].map(c => Object.assign(c, { css: `color-mix(in srgb, ${c.base} 75%, var(--bs-body-color))` }));
function cmGroupColor(key) {
    const c = CM_GROUP_PALETTE.find(p => p.key === key);
    return c ? c.css : null;
}
/** The plain hex of a palette color (for places that need a simple CSS color, e.g. Tabby's tab color bar) */
function cmGroupColorHex(key) {
    var _a, _b;
    return (_b = (_a = CM_GROUP_PALETTE.find(p => p.key === key)) === null || _a === void 0 ? void 0 : _a.base) !== null && _b !== void 0 ? _b : null;
}

;// ./src/sshSecrets.ts
// Entries of Tabby's own SSH password storage (tabby-ssh PasswordStorageService) in the Vault.
// No Angular / Tabby imports: this file is also compiled for the unit tests.
/** The secret types tabby-ssh uses in the Vault (not exported by tabby-ssh) */
const SSH_PASSWORD_SECRET = 'ssh:password';
const SSH_PASSPHRASE_SECRET = 'ssh:key-passphrase';
/** Key of a host password, exactly as tabby-ssh builds it (user + host + port) */
function sshPasswordKey(options) {
    var _a;
    return { user: options.user, host: options.host, port: (_a = options.port) !== null && _a !== void 0 ? _a : 22 };
}
function sameKey(a, b) {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    return [...keys].every(k => a[k] === b[k]);
}
/**
 * Puts the wanted secrets into the decrypted vault's secret list (in place). Returns true when the
 * list changed. A secret already stored with another value (e.g. a password the user typed and saved
 * in Tabby's own prompt) is replaced only when `overwriteOwn` is set and the secret is the host's own —
 * i.e. when the user has just saved this host in the editor.
 */
function mergeSshSecrets(secrets, wanted, overwriteOwn) {
    let changed = false;
    for (const w of wanted) {
        const idx = secrets.findIndex(s => { var _a; return s.type === w.type && sameKey((_a = s.key) !== null && _a !== void 0 ? _a : {}, w.key); });
        if (idx !== -1) {
            if (secrets[idx].value === w.value)
                continue;
            if (!(overwriteOwn && w.own))
                continue;
            secrets.splice(idx, 1);
        }
        secrets.push({ type: w.type, key: w.key, value: w.value });
        changed = true;
    }
    return changed;
}
/**
 * For each hop of a chain that just logged in: the password saved in Tabby's SSH storage when it differs
 * from the plugin's one (null — nothing to change). A value that is another hop's password is skipped:
 * Tabby's keyboard-interactive prompt saves a jump host's password under the target host's key.
 */
function passwordsSavedInTabby(secrets, hops) {
    const stored = hops.map(h => { var _a, _b; return (_b = (_a = secrets.find(s => { var _a; return s.type === SSH_PASSWORD_SECRET && sameKey((_a = s.key) !== null && _a !== void 0 ? _a : {}, h.key); })) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : null; });
    return hops.map((h, i) => {
        const value = stored[i];
        if (!value || value === h.password)
            return null;
        const otherHop = hops.some((o, j) => j !== i && (o.password === value || stored[j] === value));
        return otherHop ? null : value;
    });
}
/**
 * Which password Tabby's SSH session will find for this login, with the same lookup as tabby-ssh
 * (VaultService.getSecret): 'host' — saved for this user@host:port, 'default' — saved for this user
 * and port with an empty host (Tabby's "default password" fallback), null — none.
 */
function tabbyPasswordState(secrets, key) {
    const matches = (q) => secrets.some(s => s.type === SSH_PASSWORD_SECRET && Object.keys(q).every(k => { var _a; return ((_a = s.key) !== null && _a !== void 0 ? _a : {})[k] === q[k]; }));
    if (matches(key))
        return 'host';
    if (key.host && matches(Object.assign(Object.assign({}, key), { host: '' })))
        return 'default';
    return null;
}
/** The secret list without the password saved for exactly this login (the 'host' one of tabbyPasswordState) */
function withoutSshPassword(secrets, key) {
    return secrets.filter(s => !(s.type === SSH_PASSWORD_SECRET && Object.keys(key).every(k => { var _a; return ((_a = s.key) !== null && _a !== void 0 ? _a : {})[k] === key[k]; })));
}

;// ./src/services/connectionManager.service.ts
var ConnectionManagerService_1;









const VAULT_TYPE = 'connection-manager:credentials';
const JUMP_PROFILE_PREFIX = 'connection-manager:jump:';
const JUMP_PROFILE_GROUP = 'Tabby Home · jump hosts';
/** A host or jump host that does not answer fails with an error instead of an empty tab */
const CONNECT_TIMEOUT_MS = 20000;
let ConnectionManagerService = ConnectionManagerService_1 = class ConnectionManagerService {
    constructor(config, profilesService, vault, app, tabsService, profileProviders, injector) {
        this.config = config;
        this.profilesService = profilesService;
        this.vault = vault;
        this.app = app;
        this.tabsService = tabsService;
        this.profileProviders = profileProviders;
        this.injector = injector;
        this.connectedTabs = new Map();
        this.credentialsCache = new Map();
        this.cacheReady = false;
        /** ids of the jump profiles this plugin keeps in memory only (never written to config.yaml) */
        this.runtimeJumpProfileIds = new Set();
        /**
         * Vault writes of this plugin, one after another. Every Vault write is "decrypt all → change →
         * encrypt all", so two writes at once lose one of the changes.
         */
        this.vaultQueue = Promise.resolve();
        /** logins of the chain of each profile built for a tab (see watchTab) */
        this.profileSecrets = new WeakMap();
        this.guardConfigSerialization();
    }
    /**
     * Tabby may replace config.store.profiles with a new array (e.g. after deleting a profile in
     * Settings). Re-apply the filter right before the config is written or read as text
     * (config.yaml, the "Config file" editor, config sync), so in-memory jump profiles never leak.
     */
    guardConfigSerialization() {
        const config = this.config;
        if (config.__cmJumpGuard)
            return;
        const protect = () => {
            var _a;
            try {
                this.protectProfilesFromSaving((_a = this.config.store) === null || _a === void 0 ? void 0 : _a.profiles);
            }
            catch ( /* config not loaded yet */_b) { /* config not loaded yet */ }
        };
        for (const method of ['save', 'readRaw']) {
            const original = config[method];
            if (typeof original !== 'function')
                continue;
            config[method] = function (...args) {
                protect();
                return original.apply(this, args);
            };
        }
        Object.defineProperty(config, '__cmJumpGuard', { value: true });
    }
    // ─── Groups ────────────────────────────────────────────────────────────────
    getGroups() {
        var _a, _b;
        return (_b = (_a = this.config.store.connectionManager) === null || _a === void 0 ? void 0 : _a.groups) !== null && _b !== void 0 ? _b : [];
    }
    addGroup(name, color, parentId) {
        const group = {
            id: esm_node_v4(),
            name,
            color,
            expanded: true,
            parentId: parentId !== null && parentId !== void 0 ? parentId : null,
        };
        this.config.store.connectionManager.groups.push(group);
        this.config.save();
        return group;
    }
    updateGroup(id, changes) {
        const groups = this.config.store.connectionManager.groups;
        const idx = groups.findIndex(g => g.id === id);
        if (idx !== -1) {
            groups[idx] = Object.assign(Object.assign({}, groups[idx]), changes);
            this.config.save();
        }
    }
    deleteGroup(id) {
        const hosts = this.normalizeHosts(true);
        hosts.forEach(h => {
            if (h.groupId === id) {
                h.groupId = null;
            }
        });
        this.config.store.connectionManager.hosts = hosts;
        this.config.store.connectionManager.groups =
            this.config.store.connectionManager.groups.filter((g) => g.id !== id);
        this.config.save();
    }
    /** Puts group `draggedId` next to `targetId` (see moveNextTo) and saves the new order */
    reorderGroup(draggedId, targetId) {
        const groups = this.config.store.connectionManager.groups;
        const moved = moveNextTo(groups, draggedId, targetId);
        if (moved === groups)
            return;
        this.config.store.connectionManager.groups = moved;
        this.config.save();
    }
    toggleGroupExpanded(id) {
        const groups = this.config.store.connectionManager.groups;
        const group = groups.find(g => g.id === id);
        if (group) {
            group.expanded = !group.expanded;
            this.config.save();
        }
    }
    // ─── Hosts ─────────────────────────────────────────────────────────────────
    normalizeHosts(save = false) {
        var _a, _b;
        const cm = (_a = this.config.store.connectionManager) !== null && _a !== void 0 ? _a : (this.config.store.connectionManager = { groups: [], hosts: [] });
        const hosts = Array.isArray(cm.hosts) ? cm.hosts : [];
        const cleaned = [];
        const seen = new Set();
        for (const host of hosts) {
            if (!host || !host.id || host.deleted || host._deleted)
                continue;
            if (seen.has(host.id))
                continue;
            seen.add(host.id);
            cleaned.push(host);
        }
        if (cleaned.length !== hosts.length || !Array.isArray((_b = this.config.store.connectionManager) === null || _b === void 0 ? void 0 : _b.hosts)) {
            this.config.store.connectionManager.hosts = cleaned;
            if (save)
                this.config.save();
        }
        return cleaned;
    }
    getHosts() {
        return this.normalizeHosts(true);
    }
    addHost(host) {
        this.normalizeHosts(true);
        const newHost = Object.assign(Object.assign({}, host), { id: esm_node_v4() });
        this.config.store.connectionManager.hosts.push(newHost);
        this.config.save();
        return newHost;
    }
    updateHost(id, changes) {
        const hosts = this.normalizeHosts(true);
        const idx = hosts.findIndex(h => h.id === id);
        if (idx !== -1) {
            hosts[idx] = Object.assign(Object.assign({}, hosts[idx]), changes);
            this.config.store.connectionManager.hosts = hosts;
            this.config.save();
        }
    }
    deleteHost(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const hosts = this.normalizeHosts(false);
            this.config.store.connectionManager.hosts = hosts.filter((h) => h.id !== id);
            this.connectedTabs.delete(id);
            this.credentialsCache.delete(id);
            this.config.save();
            yield this.deleteCredentials(id);
        });
    }
    duplicateHost(id) {
        const hosts = this.normalizeHosts(true);
        const original = hosts.find(h => h.id === id);
        if (!original)
            return null;
        const copy = Object.assign(Object.assign({}, original), { id: esm_node_v4(), name: `${original.name} (copy)`, lastConnected: undefined, hasCredentials: false });
        this.config.store.connectionManager.hosts.push(copy);
        this.config.save();
        return copy;
    }
    reorderHost(draggedId, targetId) {
        const hosts = this.normalizeHosts(true);
        const draggedIdx = hosts.findIndex(h => h.id === draggedId);
        const targetIdx = hosts.findIndex(h => h.id === targetId);
        if (draggedIdx === -1 || targetIdx === -1 || draggedIdx === targetIdx)
            return;
        const [dragged] = hosts.splice(draggedIdx, 1);
        const newIdx = hosts.findIndex(h => h.id === targetId);
        hosts.splice(newIdx, 0, dragged);
        this.config.store.connectionManager.hosts = hosts;
        this.config.save();
    }
    // ─── Import / Export ───────────────────────────────────────────────────────
    exportData() {
        return JSON.stringify({
            version: 1,
            exportedAt: new Date().toISOString(),
            groups: this.getGroups(),
            hosts: this.getHosts(),
        }, null, 2);
    }
    importData(json) {
        // planImport throws on a broken file before anything is changed
        const plan = planImport(json, this.getGroups(), this.normalizeHosts(true), () => esm_node_v4());
        this.config.store.connectionManager.groups.push(...plan.groups);
        this.config.store.connectionManager.hosts.push(...plan.hosts);
        this.config.save();
        return { groupsAdded: plan.groupsAdded, hostsAdded: plan.hostsAdded, groupsSkipped: plan.groupsSkipped, hostsSkipped: plan.hostsSkipped };
    }
    // ─── Connection status ─────────────────────────────────────────────────────
    checkHostStatus(host) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            if (!host.host || host.type === 'serial')
                return 'unknown';
            try {
                // eslint-disable-next-line @typescript-eslint/no-require-imports
                const net = (external_net_namespaceFn());
                const port = (_a = host.port) !== null && _a !== void 0 ? _a : (host.type === 'ssh' ? 22 : 23);
                return yield new Promise(resolve => {
                    const socket = new net.Socket();
                    const timer = setTimeout(() => { socket.destroy(); resolve('offline'); }, 3000);
                    socket.on('connect', () => { clearTimeout(timer); socket.destroy(); resolve('online'); });
                    socket.on('error', () => { clearTimeout(timer); socket.destroy(); resolve('offline'); });
                    socket.connect(port, host.host);
                });
            }
            catch (_b) {
                return 'unknown';
            }
        });
    }
    // ─── Credentials (Vault) ───────────────────────────────────────────────────
    isVaultEnabled() {
        return this.vault.isEnabled();
    }
    ensureCache() {
        return __awaiter(this, void 0, void 0, function* () {
            if (this.cacheReady)
                return;
            if (!this.vault.isEnabled())
                return;
            const vault = yield this.vault.load();
            if (!vault)
                return;
            for (const secret of vault.secrets.filter(s => s.type === VAULT_TYPE)) {
                try {
                    this.credentialsCache.set(secret.key['hostId'], JSON.parse(secret.value));
                }
                catch ( /* skip invalid */_a) { /* skip invalid */ }
            }
            this.cacheReady = true;
        });
    }
    saveCredentials(hostId, creds) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!this.vault.isEnabled())
                return;
            yield this.ensureCache();
            yield this.withVaultLock(() => this.vault.addSecret({
                type: VAULT_TYPE,
                key: { hostId },
                value: JSON.stringify(creds),
            }));
            this.credentialsCache.set(hostId, creds);
            // saved in the editor: this host's own password / passphrase replace the ones in Tabby's SSH storage
            const host = this.getHosts().find(h => h.id === hostId);
            if ((host === null || host === void 0 ? void 0 : host.type) === 'ssh') {
                try {
                    const secrets = [];
                    yield this.buildProfileOptions(host, creds, new Set([host.id]), true, creds, secrets);
                    yield this.writeSshSecrets(secrets, true);
                }
                catch (e) {
                    console.error('[ConnectionManager] Could not update SSH credentials in the vault', e);
                }
            }
        });
    }
    /** Runs a Vault write after the previous ones of this plugin */
    withVaultLock(fn) {
        const run = this.vaultQueue.then(fn, fn);
        this.vaultQueue = run.catch(() => null);
        return run;
    }
    getCredentials(hostId) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            if (!this.vault.isEnabled())
                return null;
            yield this.ensureCache();
            return (_a = this.credentialsCache.get(hostId)) !== null && _a !== void 0 ? _a : null;
        });
    }
    deleteCredentials(hostId) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!this.vault.isEnabled())
                return;
            yield this.withVaultLock(() => this.vault.removeSecret(VAULT_TYPE, { hostId }));
            this.credentialsCache.delete(hostId);
        });
    }
    // ─── Connect ───────────────────────────────────────────────────────────────
    connect(host) {
        return __awaiter(this, void 0, void 0, function* () {
            const profile = yield this.buildProfile(host);
            if (!profile)
                return null;
            const params = yield this.profilesService.newTabParametersForProfile(profile);
            if (!params)
                return null;
            const tab = this.tabsService.create(params);
            this.watchTab(host, tab, profile);
            this.app.addTabRaw(tab);
            this.app.selectTab(tab);
            this.updateHost(host.id, { lastConnected: Date.now() });
            this.trackTab(host.id, tab);
            return tab;
        });
    }
    connectAllSplit(hosts) {
        return __awaiter(this, void 0, void 0, function* () {
            if (hosts.length === 0)
                return null;
            if (hosts.length === 1) {
                yield this.connect(hosts[0]);
                return null;
            }
            const splitTab = this.tabsService.create({ type: external_tabby_core_.SplitTabComponent });
            this.app.addTabRaw(splitTab);
            this.app.selectTab(splitTab);
            let prevTab = null;
            for (const host of hosts) {
                const profile = yield this.buildProfile(host);
                if (!profile)
                    continue;
                const params = yield this.profilesService.newTabParametersForProfile(profile);
                if (!params)
                    continue;
                const tab = this.tabsService.create(params);
                this.watchTab(host, tab, profile);
                this.updateHost(host.id, { lastConnected: Date.now() });
                yield splitTab.addTab(tab, prevTab, 'r');
                this.trackTab(host.id, tab);
                prevTab = tab;
            }
            return splitTab;
        });
    }
    sendMultiExec(command, hostIds) {
        const line = command.endsWith('\n') ? command : command + '\r';
        for (const id of hostIds) {
            const tab = this.connectedTabs.get(id);
            if (!tab)
                continue;
            const session = tab.session;
            if (!(session === null || session === void 0 ? void 0 : session.open))
                continue;
            tab.sendInput(line);
        }
    }
    sendRaw(data, hostIds) {
        for (const id of hostIds) {
            const tab = this.connectedTabs.get(id);
            if (!tab)
                continue;
            const session = tab.session;
            if (!(session === null || session === void 0 ? void 0 : session.open))
                continue;
            tab.sendInput(data);
        }
    }
    createTerminalTab(host) {
        return __awaiter(this, void 0, void 0, function* () {
            const profile = yield this.buildProfile(host);
            if (!profile)
                return null;
            const params = yield this.profilesService.newTabParametersForProfile(profile);
            if (!params)
                return null;
            const tab = this.tabsService.create(params);
            this.watchTab(host, tab, profile);
            this.updateHost(host.id, { lastConnected: Date.now() });
            this.trackTab(host.id, tab);
            return tab;
        });
    }
    trackTab(hostId, tab) {
        this.connectedTabs.set(hostId, tab);
        tab.destroyed$.subscribe(() => {
            if (this.connectedTabs.get(hostId) === tab) {
                this.connectedTabs.delete(hostId);
            }
        });
    }
    buildProfile(host) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            if (host.profileId) {
                const profiles = yield this.profilesService.getProfiles();
                const found = profiles.find(p => p.id === host.profileId);
                if (found)
                    return found;
            }
            const provider = this.profileProviders.find(p => p.id === host.type);
            if (!provider) {
                console.error(`[ConnectionManager] No provider for type: ${host.type}`);
                return null;
            }
            const credentials = yield this.getCredentials(host.id);
            // the logins of the whole chain go to Tabby's SSH storage in one Vault write, before the tab starts
            const secrets = [];
            const options = yield this.buildProfileOptions(host, credentials, undefined, true, credentials, secrets);
            yield this.writeSshSecrets(secrets, false);
            if (host.type === 'ssh') {
                // Every tab gets its own SSH connection (like MobaXterm / `ssh`): with Tabby's shared one a
                // second tab to the same host waited on a stalled connection with an empty window
                options.reuseSession = false;
                options.readyTimeout = CONNECT_TIMEOUT_MS;
            }
            const profile = {
                id: `connection-manager:temp:${host.id}`,
                type: host.type,
                name: host.name,
                group: '',
                options,
            };
            // the tab gets the color of the host's group: Tabby draws it as a bar under the tab title,
            // on inactive tabs too, so it is easy to see which group each open tab belongs to
            const groupColor = cmGroupColorHex((_a = this.getGroups().find(g => g.id === host.groupId)) === null || _a === void 0 ? void 0 : _a.color);
            if (groupColor)
                profile.color = groupColor;
            this.profileSecrets.set(profile, secrets);
            return profile;
        });
    }
    /**
     * For a tab of a plugin host: shows the jump host path while connecting (Tabby itself only prints
     * "Connecting to …" for each hop), and after a successful login takes over passwords the user typed
     * and saved in Tabby's own prompt, so the plugin and Tabby keep the same password.
     */
    watchTab(host, tab, profile) {
        var _a, _b;
        const t = tab;
        if (!String((_a = profile.id) !== null && _a !== void 0 ? _a : '').startsWith('connection-manager:temp:'))
            return;
        try {
            const hops = host.type === 'ssh' ? describeJumpHops(host, this.getHosts()) : [];
            if (hops.length && t.frontendReady$ && typeof t.write === 'function') {
                const target = `${host.username ? `${host.username}@` : ''}${host.host}${host.port && Number(host.port) !== 22 ? `:${host.port}` : ''}`;
                const line = `\r\n\x1b[30m\x1b[47m Tabby Home \x1b[0m Jump path: You → ${[...hops, target].join(' → ')}\r\n`;
                const sub = t.frontendReady$.subscribe(() => {
                    sub === null || sub === void 0 ? void 0 : sub.unsubscribe();
                    t.write(line).catch(() => null);
                });
            }
            const passwords = ((_b = this.profileSecrets.get(profile)) !== null && _b !== void 0 ? _b : []).filter(s => { var _a; return ((_a = s.ref) === null || _a === void 0 ? void 0 : _a.authType) === 'password' && s.options.user; });
            if (passwords.length && t.sessionChanged$) {
                const sub = t.sessionChanged$.subscribe((session) => {
                    if (!session)
                        return;
                    sub === null || sub === void 0 ? void 0 : sub.unsubscribe();
                    // Tabby saves a password typed in its prompt right after the login, without waiting for the write
                    setTimeout(() => {
                        this.syncPasswordsFromTabby(passwords).catch(e => console.error('[ConnectionManager] Could not sync passwords', e));
                    }, 3000);
                });
                tab.destroyed$.subscribe(() => sub === null || sub === void 0 ? void 0 : sub.unsubscribe());
            }
        }
        catch (e) {
            console.error('[ConnectionManager] watchTab', e);
        }
    }
    /** After a login: a password saved in Tabby's SSH storage that differs from the plugin's one replaces it */
    syncPasswordsFromTabby(sources) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!this.vault.isEnabled())
                return;
            const vault = yield this.vault.load();
            if (!vault)
                return;
            const updates = passwordsSavedInTabby(vault.secrets, sources.map(s => { var _a; return ({ key: sshPasswordKey(s.options), password: (_a = s.ref) === null || _a === void 0 ? void 0 : _a.password }); }));
            const owners = new Set();
            updates.forEach((password, i) => {
                const ref = sources[i].ref;
                if (password == null || !ref)
                    return;
                const owner = this.findCredentialsOwner(ref);
                if (!owner)
                    return;
                ref.password = password;
                owners.add(owner);
            });
            for (const hostId of owners) {
                const creds = this.credentialsCache.get(hostId);
                if (!creds)
                    continue;
                yield this.withVaultLock(() => this.vault.addSecret({ type: VAULT_TYPE, key: { hostId }, value: JSON.stringify(creds) }));
                console.info(`[ConnectionManager] Password of ${hostId} updated from Tabby's SSH storage`);
            }
        });
    }
    /** Id of the host whose saved credentials contain this object (the host itself or one of its manual hops) */
    findCredentialsOwner(ref) {
        for (const [hostId, root] of this.credentialsCache) {
            for (let c = root; c; c = c.jumpHost) {
                if (c === ref)
                    return hostId;
            }
        }
        return null;
    }
    getAvailableProviders() {
        return this.profileProviders;
    }
    /**
     * The password and the key passphrase are NOT put into the profile: Tabby keeps the profile of
     * an open tab for "restore tabs on start" in plain localStorage on disk. They go to Tabby's own
     * SSH password storage in the Vault instead (see storeSshSecrets), where Tabby's SSH session
     * looks them up by host/port/user and by key hash — also for restored and duplicated tabs.
     */
    applySshCredentials(options, creds) {
        var _a;
        if (!creds)
            return;
        if (creds.authType === 'password') {
            options.auth = 'password';
        }
        else if (creds.authType === 'privateKey' && creds.privateKey) {
            const privateKeyPath = creds.privateKey;
            if (typeof privateKeyPath === 'string' && privateKeyPath.includes('PRIVATE KEY-----')) {
                console.error('[ConnectionManager] Private key file path is required for SSH key authentication');
                return;
            }
            options.auth = 'publicKey';
            options.privateKeys = [privateKeyPath];
        }
        else if (creds.authType === 'agent') {
            options.auth = 'agent';
        }
        else if (((_a = creds.authType) !== null && _a !== void 0 ? _a : 'none') === 'none') {
            options.auth = null;
        }
    }
    /** Tabby's SSH password storage (tabby-ssh); null when the SSH plugin is not available */
    getPasswordStorage() {
        try {
            const ssh = require('tabby-ssh');
            return (ssh === null || ssh === void 0 ? void 0 : ssh.PasswordStorageService) ? this.injector.get(ssh.PasswordStorageService) : null;
        }
        catch (_a) {
            return null;
        }
    }
    /**
     * Whether Tabby's own SSH password storage (Vault) has a password for this login — Tabby uses it
     * when the plugin has no password for the host. 'default' — a password saved for this user with no host.
     */
    getTabbyPasswordState(login) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!login.host || !login.user || !this.vault.isEnabled() || !this.getPasswordStorage())
                return null;
            const vault = yield this.vault.load();
            return vault ? tabbyPasswordState(vault.secrets, sshPasswordKey(login)) : null;
        });
    }
    /** Removes the password saved in Tabby's SSH storage for exactly this login */
    forgetTabbyPassword(login) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!login.host || !login.user || !this.vault.isEnabled())
                return;
            yield this.withVaultLock(() => __awaiter(this, void 0, void 0, function* () {
                const vault = yield this.vault.load();
                if (!vault)
                    return;
                const left = withoutSshPassword(vault.secrets, sshPasswordKey(login));
                if (left.length === vault.secrets.length)
                    return;
                vault.secrets = left;
                yield this.vault.save(vault);
            }));
        });
    }
    /** Puts a host's password / key passphrase into Tabby's SSH password storage (Vault) */
    storeSshSecrets(options, creds) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!creds)
                return;
            yield this.writeSshSecrets([{ options, creds, own: true }], true);
        });
    }
    /**
     * Writes the logins of a connection chain into Tabby's SSH password storage (where Tabby's SSH
     * session looks them up by user/host/port and by key hash) in ONE Vault write, after the previous
     * Vault writes of this plugin. tabby-ssh's own savePassword does not wait for its write, so
     * calling it for every hop made the writes overlap and lose each other's secrets.
     * A value already in Tabby's storage (e.g. typed and saved in Tabby's password prompt) is kept,
     * unless `overwriteOwn` is set — the host has just been saved in the editor.
     */
    writeSshSecrets(sources, overwriteOwn) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!sources.length || !this.vault.isEnabled() || !this.getPasswordStorage())
                return;
            try {
                const wanted = [];
                for (const { options, creds, own } of sources) {
                    if (creds.password && options.user) {
                        wanted.push({ type: SSH_PASSWORD_SECRET, key: sshPasswordKey(options), value: creds.password, own });
                    }
                    if (creds.passphrase && creds.privateKey) {
                        try {
                            // the same id Tabby uses: sha512 of the key file contents
                            const contents = (yield require('fs').promises.readFile(creds.privateKey)).toString();
                            const hash = require('crypto').createHash('sha512').update(contents).digest('hex');
                            wanted.push({ type: SSH_PASSPHRASE_SECRET, key: { hash }, value: creds.passphrase, own });
                        }
                        catch (e) {
                            console.error('[ConnectionManager] Could not read the private key file', e);
                        }
                    }
                }
                if (!wanted.length)
                    return;
                yield this.withVaultLock(() => __awaiter(this, void 0, void 0, function* () {
                    const vault = yield this.vault.load();
                    if (!vault)
                        return;
                    if (mergeSshSecrets(vault.secrets, wanted, overwriteOwn)) {
                        yield this.vault.save(vault);
                    }
                }));
            }
            catch (e) {
                console.error('[ConnectionManager] Could not store SSH credentials in the vault', e);
            }
        });
    }
    getJumpHostCandidates(currentHostId) {
        return this.getHosts().filter(h => h.type === 'ssh' && h.id !== currentHostId);
    }
    /**
     * Tabby's SSH session finds a jump host by profile id in ProfilesService.getProfiles(),
     * so jump profiles have to be in config.store.profiles while Tabby runs. They are
     * kept in memory only: hidden from profile lists (isBuiltin + isTemplate) and
     * filtered out whenever the config is serialized, so they (and the passwords in them)
     * never reach config.yaml.
     */
    ensureRuntimeJumpProfile(profile) {
        var _a;
        const profiles = (_a = this.config.store.profiles) !== null && _a !== void 0 ? _a : (this.config.store.profiles = []);
        const idx = profiles.findIndex(p => p.id === profile.id);
        if (idx !== -1 && !this.runtimeJumpProfileIds.has(profile.id)) {
            // a persisted profile that one of the user's own profiles points to: keep it as it was
            profiles[idx] = Object.assign(Object.assign({}, profiles[idx]), profile);
            return;
        }
        const runtime = Object.assign(Object.assign({}, profile), { isBuiltin: true, isTemplate: true });
        this.runtimeJumpProfileIds.add(profile.id);
        if (idx === -1) {
            profiles.push(runtime);
        }
        else {
            profiles[idx] = runtime;
        }
        this.protectProfilesFromSaving(profiles);
    }
    protectProfilesFromSaving(profiles) {
        if (!Array.isArray(profiles) || !this.runtimeJumpProfileIds.size || Object.prototype.hasOwnProperty.call(profiles, 'toJSON'))
            return;
        const runtimeIds = this.runtimeJumpProfileIds;
        Object.defineProperty(profiles, 'toJSON', {
            value: function () {
                return Array.prototype.filter.call(this, (p) => !(p && p.id && runtimeIds.has(p.id)));
            },
            enumerable: false,
            configurable: true,
            writable: true,
        });
    }
    static isPluginJumpProfileId(id) {
        return typeof id === 'string' && id.startsWith(JUMP_PROFILE_PREFIX);
    }
    /**
     * Runs once on startup:
     * 1. removes the "(jump)" profiles that older versions saved into config.yaml (one per
     *    host + jump host pair, with the jump host password in plain text), unless one of
     *    the user's own profiles uses it as its jump host;
     * 2. registers in-memory jump profiles for all hosts, without touching the vault, so
     *    tabs Tabby restores from the previous session still find their jump host.
     */
    initJumpProfiles() {
        var _a, _b;
        return __awaiter(this, void 0, void 0, function* () {
            let removed = 0;
            const profiles = this.config.store.profiles;
            if (Array.isArray(profiles)) {
                const referenced = new Set(profiles
                    .filter(p => p && !ConnectionManagerService_1.isPluginJumpProfileId(p.id))
                    .map(p => { var _a; return (_a = p.options) === null || _a === void 0 ? void 0 : _a.jumpHost; })
                    .filter(Boolean));
                const keep = profiles.filter(p => !p || !ConnectionManagerService_1.isPluginJumpProfileId(p.id) || referenced.has(p.id));
                removed = profiles.length - keep.length;
                if (removed > 0) {
                    this.config.store.profiles = keep;
                    yield this.config.save();
                    console.info(`[ConnectionManager] Removed ${removed} saved jump host profiles from config.yaml`);
                }
            }
            const hosts = this.getHosts();
            const resolved = new Map();
            for (const host of hosts) {
                if (host.type !== 'ssh' || !((_a = host.jumpHost) === null || _a === void 0 ? void 0 : _a.enabled))
                    continue;
                try {
                    const profile = yield this.resolveJumpHostProfile(host, null, new Set([host.id]), false);
                    if (profile)
                        resolved.set(host.id, profile);
                }
                catch ( /* a broken jump config must not stop startup */_c) { /* a broken jump config must not stop startup */ }
            }
            // Tabs restored from a session of an older version point to the old per-host ids
            // ("connection-manager:jump:<host id>:<jump id>"): register those ids as aliases
            for (const id of this.recoveredJumpProfileIds()) {
                const profiles = (_b = this.config.store.profiles) !== null && _b !== void 0 ? _b : [];
                if (profiles.some(p => p.id === id))
                    continue;
                const hostId = id.slice(JUMP_PROFILE_PREFIX.length).split(':')[0];
                const target = resolved.get(hostId);
                if (target)
                    this.ensureRuntimeJumpProfile(Object.assign(Object.assign({}, target), { id }));
            }
            return removed;
        });
    }
    /** Jump profile ids referenced by the tabs Tabby is about to restore */
    recoveredJumpProfileIds() {
        var _a;
        try {
            const raw = (_a = window.localStorage.tabsRecovery) !== null && _a !== void 0 ? _a : '';
            const ids = new Set();
            const re = /"jumpHost"\s*:\s*"(connection-manager:jump:[^"]+)"/g;
            let m;
            while ((m = re.exec(raw)))
                ids.add(m[1]);
            return [...ids];
        }
        catch (_b) {
            return [];
        }
    }
    resolveJumpHostProfile(host, creds, visited, useVault = true, secrets = null, own = true) {
        var _a, _b;
        return __awaiter(this, void 0, void 0, function* () {
            // hop rules: see resolveJumpStep (the same rules for Copy SSH command and the editor)
            const step = resolveJumpStep(host, this.getHosts(), visited);
            if ((step === null || step === void 0 ? void 0 : step.kind) === 'loop') {
                console.warn(`[ConnectionManager] Jump host cycle detected for ${step.host.id}`);
            }
            if ((step === null || step === void 0 ? void 0 : step.kind) !== 'hop' || !step.node.host) {
                return null;
            }
            const jumpHost = step.node;
            // creds: credentials tree of this host position; jumpCreds: authentication of this hop;
            // chainCreds: where the credentials of the next hop are
            let jumpCreds = (_a = creds === null || creds === void 0 ? void 0 : creds.jumpHost) !== null && _a !== void 0 ? _a : null;
            let chainCreds = jumpCreds;
            // whether these credentials come from the same settings as `creds` (`own`) or from another host of the list
            let jumpOwn = own;
            let chainOwn = own;
            if (step.existing) {
                jumpCreds = useVault ? yield this.getCredentials(step.existing.id) : null;
                // own list of hops: the next hop's credentials are in this host's tree, otherwise in the jump host's own
                chainCreds = step.ownList ? ((_b = creds === null || creds === void 0 ? void 0 : creds.jumpHost) !== null && _b !== void 0 ? _b : null) : jumpCreds;
                jumpOwn = false;
                chainOwn = step.ownList ? own : false;
            }
            const jumpOptions = yield this.buildProfileOptions(jumpHost, jumpCreds, visited, useVault, chainCreds, secrets, jumpOwn, chainOwn);
            // Every tab gets its own connection to the jump host (like `ssh -J`): with Tabby's shared
            // connection one stalled or silently dropped jump connection hung all tabs behind it, and new
            // tabs waited on it forever (empty tab) until Tabby was restarted.
            jumpOptions.reuseSession = false;
            jumpOptions.readyTimeout = CONNECT_TIMEOUT_MS;
            // One profile per jump host (not per target host): hosts behind the same bastion share it.
            // Inline jump configs belong to their host, their id ("inline:<host id>") is unique already.
            const profile = {
                id: `${JUMP_PROFILE_PREFIX}${jumpHost.id}`,
                type: 'ssh',
                name: `${jumpHost.name || jumpHost.host} (jump)`,
                group: JUMP_PROFILE_GROUP,
                options: jumpOptions,
            };
            this.ensureRuntimeJumpProfile(profile);
            return profile;
        });
    }
    /**
     * `secrets` collects the logins to put into Tabby's SSH storage (see writeSshSecrets); without it they
     * are written right away. `own` / `chainOwn`: `creds` / `chainCreds` come from the edited host's own settings.
     */
    buildProfileOptions(host, creds, visited = new Set(), useVault = true, chainCreds = creds, secrets = null, own = true, chainOwn = own) {
        var _a, _b, _c, _d, _e, _f, _g;
        return __awaiter(this, void 0, void 0, function* () {
            if (host.type === 'ssh') {
                if (host.id) {
                    visited.add(host.id);
                }
                const options = {
                    host: (_a = host.host) !== null && _a !== void 0 ? _a : '',
                    port: (_b = host.port) !== null && _b !== void 0 ? _b : 22,
                    user: (_c = host.username) !== null && _c !== void 0 ? _c : '',
                    jumpHost: null,
                    proxyCommand: null,
                };
                this.applySshCredentials(options, creds);
                if (useVault && creds && (creds.authType === 'password' || creds.authType === 'privateKey')) {
                    const source = {
                        options,
                        creds: {
                            password: creds.authType === 'password' ? creds.password : undefined,
                            privateKey: creds.authType === 'privateKey' ? creds.privateKey : undefined,
                            passphrase: creds.authType === 'privateKey' ? creds.passphrase : undefined,
                        },
                        own,
                        ref: creds,
                    };
                    if (secrets)
                        secrets.push(source);
                    else
                        yield this.writeSshSecrets([source], false);
                }
                const jumpProfile = yield this.resolveJumpHostProfile(host, chainCreds, visited, useVault, secrets, chainOwn);
                if (jumpProfile) {
                    options.jumpHost = jumpProfile.id;
                }
                return options;
            }
            if (host.type === 'telnet') {
                return {
                    host: (_d = host.host) !== null && _d !== void 0 ? _d : '',
                    port: (_e = host.port) !== null && _e !== void 0 ? _e : 23,
                };
            }
            if (host.type === 'serial') {
                return {
                    port: (_f = host.host) !== null && _f !== void 0 ? _f : '',
                    baudrate: (_g = host.port) !== null && _g !== void 0 ? _g : 9600,
                };
            }
            return {};
        });
    }
};
ConnectionManagerService.ctorParameters = () => [
    { type: external_tabby_core_.ConfigService },
    { type: external_tabby_core_.ProfilesService },
    { type: external_tabby_core_.VaultService },
    { type: external_tabby_core_.AppService },
    { type: external_tabby_core_.TabsService },
    { type: Array, decorators: [{ type: core_.Inject, args: [external_tabby_core_.ProfileProvider,] }] },
    { type: core_.Injector }
];
ConnectionManagerService = ConnectionManagerService_1 = __decorate([
    (0,core_.Injectable)({ providedIn: 'root' }),
    __metadata("design:paramtypes", [external_tabby_core_.ConfigService,
        external_tabby_core_.ProfilesService,
        external_tabby_core_.VaultService,
        external_tabby_core_.AppService,
        external_tabby_core_.TabsService, Array, core_.Injector])
], ConnectionManagerService);


;// ./src/api.ts
// Types shared by the plugin. The original api.ts was not shipped with the
// package (type-only files are erased at compile time), so it was
// reconstructed from how these objects are used across the sources.
/** Tags as an array: older configs and imported files may hold a comma-separated string */
function normalizeTags(raw) {
    if (Array.isArray(raw))
        return raw.map(t => String(t).trim()).filter(Boolean);
    if (typeof raw === 'string')
        return raw.split(',').map(t => t.trim()).filter(Boolean);
    return [];
}

;// ./src/search.ts
// Search rules of the Home panel. No Angular / Tabby imports: this file is also compiled for the unit tests.

/** Own tags of the host + tags of its group, without duplicates (case-insensitive) */
function mergeHostTags(host, group) {
    const all = [...normalizeTags(host.tags), ...normalizeTags(group === null || group === void 0 ? void 0 : group.tags)];
    const seen = new Set();
    return all.filter(t => {
        const key = t.toLowerCase();
        if (seen.has(key))
            return false;
        seen.add(key);
        return true;
    });
}
/**
 * Does the host match the search query: `type:`, `name:`, `user:`, `tag:`, `group:` filters,
 * plain words, `&&` (all) or `||` (any). The host also gets the tags of its group.
 */
function hostMatchesQuery(host, group, query) {
    var _a;
    if (!query)
        return true;
    const groupName = (_a = group === null || group === void 0 ? void 0 : group.name) !== null && _a !== void 0 ? _a : '';
    // the host's own tags plus the tags of its group
    const tags = mergeHostTags(host, group);
    const matchToken = (token) => {
        var _a, _b, _c, _d, _e;
        // "/tag:prod" (slash left from the command list) works like "tag:prod"
        const t = token.trim().replace(/^\/(?=(tag|group|user|type|name):)/, '');
        if (!t)
            return true;
        const colonIdx = t.indexOf(':');
        if (colonIdx > 0) {
            const prefix = t.slice(0, colonIdx);
            const val = t.slice(colonIdx + 1);
            switch (prefix) {
                case 'type':
                    return ((_a = host.type) !== null && _a !== void 0 ? _a : '').toLowerCase() === val;
                case 'name':
                    return host.name.toLowerCase().includes(val);
                case 'user':
                    return ((_b = host.username) !== null && _b !== void 0 ? _b : '').toLowerCase().includes(val);
                case 'tag':
                    return tags.some(tag => tag.toLowerCase().includes(val));
                case 'group':
                    return groupName.toLowerCase().includes(val);
            }
        }
        return (host.name.toLowerCase().includes(t) ||
            ((_c = host.host) !== null && _c !== void 0 ? _c : '').toLowerCase().includes(t) ||
            ((_d = host.username) !== null && _d !== void 0 ? _d : '').toLowerCase().includes(t) ||
            tags.some(tag => tag.toLowerCase().includes(t)) ||
            ((_e = host.notes) !== null && _e !== void 0 ? _e : '').toLowerCase().includes(t) ||
            groupName.toLowerCase().includes(t));
    };
    const q = query.toLowerCase();
    if (q.includes('||')) {
        return q.split('||').some(token => matchToken(token));
    }
    if (q.includes('&&')) {
        return q.split('&&').every(token => matchToken(token));
    }
    return matchToken(q);
}

;// ./src/components/hostEditor.component.ts






let HostEditorComponent = class HostEditorComponent {
    constructor(activeModal, manager) {
        this.activeModal = activeModal;
        this.manager = manager;
        this.editMode = false;
        this.host = {
            type: 'ssh',
            port: 22,
            groupId: null,
        };
        this.groups = [];
        /** Hosts edited at once (bulk credential editing); length > 1 means bulk mode */
        this.bulkHosts = [];
        this.credentials = { authType: 'none' };
        /** Jump hosts in connection order (first hop first) */
        this.jumpHops = [];
        this.vaultEnabled = false;
        this.showPassword = false;
        this.showPassphrase = false;
        /** Password Tabby itself has saved for this login (used when Auth type is None), see refreshTabbyPassword */
        this.tabbyPassword = undefined;
        this.tabbyPasswordTimer = null;
        this.bulkUsernameMixed = false;
        this.jumpHostCandidates = [];
        /** All hosts, to follow jump hosts that have their own jump host */
        this.allHosts = [];
        /** Tags as typed in the editor; parsed into host.tags on save */
        this.tagsText = '';
        this.connectionTypes = [
            { id: 'ssh', label: 'SSH', defaultPort: 22 },
            { id: 'telnet', label: 'Telnet', defaultPort: 23 },
            { id: 'serial', label: 'Serial', defaultPort: 9600 },
        ];
        this.availableTypes = this.connectionTypes;
    }
    ngOnInit() {
        return __awaiter(this, void 0, void 0, function* () {
            this.groups = this.manager.getGroups();
            this.tagsText = normalizeTags(this.host.tags).join(', ');
            this.allHosts = this.manager.getHosts();
            this.jumpHostCandidates = this.manager.getJumpHostCandidates(this.host.id);
            if (this.host.type === 'ssh' && !this.host.jumpHost) {
                this.host.jumpHost = { enabled: false, mode: 'existing', port: 22, authType: 'none' };
            }
            const installedTypes = this.manager.getAvailableProviders().map(p => p.id);
            this.availableTypes = this.connectionTypes.filter(t => installedTypes.includes(t.id));
            this.vaultEnabled = this.manager.isVaultEnabled();
            if (this.editMode && this.host.id) {
                const creds = yield this.manager.getCredentials(this.host.id);
                if (creds) {
                    this.credentials = creds;
                }
            }
            this.jumpHops = this.hopsFromConfig(this.host.jumpHost, this.credentials.jumpHost);
            if (!this.jumpHops.length)
                this.jumpHops = [this.newHop()];
            this.refreshTabbyPassword();
        });
    }
    /** user@host:port as Tabby keys saved passwords */
    get tabbyLoginLabel() {
        var _a;
        return `${this.host.username}@${this.host.host}:${(_a = this.host.port) !== null && _a !== void 0 ? _a : 22}`;
    }
    /** Looks up (again, after the address / port / user changed) whether Tabby has a saved password */
    refreshTabbyPassword() {
        clearTimeout(this.tabbyPasswordTimer);
        this.tabbyPasswordTimer = setTimeout(() => __awaiter(this, void 0, void 0, function* () {
            var _a;
            if (this.host.type !== 'ssh' || !this.vaultEnabled || this.bulkHosts.length > 1) {
                this.tabbyPassword = null;
                return;
            }
            try {
                this.tabbyPassword = yield this.manager.getTabbyPasswordState({ host: this.host.host, port: (_a = this.host.port) !== null && _a !== void 0 ? _a : 22, user: this.host.username });
            }
            catch (_b) {
                this.tabbyPassword = null;
            }
        }), 300);
    }
    forgetTabbyPassword() {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            yield this.manager.forgetTabbyPassword({ host: this.host.host, port: (_a = this.host.port) !== null && _a !== void 0 ? _a : 22, user: this.host.username });
            this.refreshTabbyPassword();
        });
    }
    // ─── Jump hosts ────────────────────────────────────────────────────────────
    newHop() {
        return { mode: 'existing', hostId: null, host: '', port: 22, username: '', creds: { authType: 'none' } };
    }
    /** Saved config (nearest hop first, linked by `next`) → editor rows (first hop first) */
    hopsFromConfig(config, creds) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        const rows = [];
        let node = config;
        let nodeCreds = creds;
        for (let depth = 0; node && depth < 16; depth++) {
            const mode = (_a = node.mode) !== null && _a !== void 0 ? _a : (node.hostId ? 'existing' : 'manual');
            rows.push({
                mode,
                hostId: (_b = node.hostId) !== null && _b !== void 0 ? _b : null,
                name: node.name,
                host: (_c = node.host) !== null && _c !== void 0 ? _c : '',
                port: (_d = node.port) !== null && _d !== void 0 ? _d : 22,
                username: (_e = node.username) !== null && _e !== void 0 ? _e : '',
                creds: mode === 'manual'
                    ? { authType: (_g = (_f = nodeCreds === null || nodeCreds === void 0 ? void 0 : nodeCreds.authType) !== null && _f !== void 0 ? _f : node.authType) !== null && _g !== void 0 ? _g : 'none', password: nodeCreds === null || nodeCreds === void 0 ? void 0 : nodeCreds.password, privateKey: nodeCreds === null || nodeCreds === void 0 ? void 0 : nodeCreds.privateKey, passphrase: nodeCreds === null || nodeCreds === void 0 ? void 0 : nodeCreds.passphrase }
                    : { authType: 'none' },
            });
            if (!((_h = node.next) === null || _h === void 0 ? void 0 : _h.enabled))
                break;
            node = node.next;
            nodeCreds = nodeCreds === null || nodeCreds === void 0 ? void 0 : nodeCreds.jumpHost;
        }
        return rows.reverse();
    }
    /** Editor rows → config saved on the host (nearest hop first, linked by `next`) */
    buildJumpConfig(enabled = true) {
        var _a, _b;
        let next;
        for (const row of this.jumpHops) {
            const node = row.mode === 'existing'
                ? { enabled: true, mode: 'existing', hostId: (_a = row.hostId) !== null && _a !== void 0 ? _a : undefined }
                : {
                    enabled: true,
                    mode: 'manual',
                    name: row.name,
                    host: row.host.trim(),
                    port: Number(row.port) || 22,
                    username: row.username.trim(),
                    authType: (_b = row.creds.authType) !== null && _b !== void 0 ? _b : 'none',
                };
            if (next)
                node.next = next;
            next = node;
        }
        if (next)
            next.enabled = enabled;
        return next;
    }
    /** Credentials of the manual hops, nested the same way as the config */
    buildJumpCredentials() {
        var _a;
        let next;
        for (const row of this.jumpHops) {
            const node = row.mode === 'manual'
                ? { authType: (_a = row.creds.authType) !== null && _a !== void 0 ? _a : 'none', password: row.creds.password, privateKey: row.creds.privateKey, passphrase: row.creds.passphrase }
                : { authType: 'none' };
            if (next)
                node.jumpHost = next;
            next = node;
        }
        return next;
    }
    addJumpHop() {
        this.jumpHops.push(this.newHop());
    }
    removeJumpHop(index) {
        this.jumpHops.splice(index, 1);
        if (!this.jumpHops.length) {
            this.jumpHops.push(this.newHop());
            this.setJumpHostEnabled(false);
        }
    }
    moveJumpHop(index, delta) {
        const to = index + delta;
        if (to < 0 || to >= this.jumpHops.length)
            return;
        const [row] = this.jumpHops.splice(index, 1);
        this.jumpHops.splice(to, 0, row);
    }
    onHopModeChange(row) {
        if (row.mode === 'manual') {
            row.hostId = null;
            row.port = row.port || 22;
        }
    }
    onHopKeyFileChange(row, event) {
        var _a;
        const input = event.target;
        if (!((_a = input.files) === null || _a === void 0 ? void 0 : _a.length))
            return;
        const privateKeyPath = this.getSelectedFilePath(input.files[0]);
        if (privateKeyPath) {
            row.creds.privateKey = privateKeyPath;
            return;
        }
        console.error('[ConnectionManager] Could not resolve jump private key file path');
        input.value = '';
    }
    hopCandidates(row) {
        return this.jumpHostCandidates;
    }
    trackHop(index) {
        return index;
    }
    onTypeChange() {
        const t = this.availableTypes.find(t => t.id === this.host.type);
        if (t && !this.host.port) {
            this.host.port = t.defaultPort;
        }
        if (this.host.type !== 'ssh') {
            this.credentials.authType = 'none';
            if (this.host.jumpHost) {
                this.host.jumpHost.enabled = false;
            }
        }
    }
    get portLabel() {
        return this.host.type === 'serial' ? 'Baud rate' : 'Port';
    }
    get hostLabel() {
        return this.host.type === 'serial' ? 'Serial port (e.g. COM3)' : 'Hostname / IP';
    }
    get usernamePlaceholder() {
        if (this.bulkHosts.length > 1 && this.bulkUsernameMixed)
            return 'Multiple values';
        return this.editMode ? '' : 'root';
    }
    get isValid() {
        var _a;
        if (this.bulkHosts.length > 1)
            return !!(this.host.username && this.host.username.trim());
        if (!(this.host.name && this.host.type && this.host.host))
            return false;
        if (this.host.type !== 'ssh' || !((_a = this.host.jumpHost) === null || _a === void 0 ? void 0 : _a.enabled))
            return true;
        return this.jumpHops.length > 0 && this.jumpHops.every(row => row.mode === 'existing'
            ? !!row.hostId && row.hostId !== this.host.id
            : !!row.host.trim());
    }
    onPrivateKeyFileChange(event) {
        var _a;
        const input = event.target;
        if (!((_a = input.files) === null || _a === void 0 ? void 0 : _a.length))
            return;
        const file = input.files[0];
        const privateKeyPath = this.getSelectedFilePath(file);
        if (privateKeyPath) {
            this.credentials.privateKey = privateKeyPath;
            return;
        }
        console.error('[ConnectionManager] Could not resolve private key file path');
        input.value = '';
    }
    /** Absolute path of a picked file: File.path (older Electron) or webUtils (newer) */
    getSelectedFilePath(file) {
        var _a, _b;
        const legacyPath = file.path;
        if (legacyPath) {
            return legacyPath;
        }
        try {
            // __non_webpack_require__ is emitted as the runtime `require` (webpack must not bundle 'electron')
            const electronRequire = typeof require === 'function' ? require : (_a = globalThis === null || globalThis === void 0 ? void 0 : globalThis.window) === null || _a === void 0 ? void 0 : _a.require;
            return (_b = electronRequire === null || electronRequire === void 0 ? void 0 : electronRequire('electron')) === null || _b === void 0 ? void 0 : _b.webUtils.getPathForFile(file);
        }
        catch (_c) {
            return undefined;
        }
    }
    setJumpHostEnabled(enabled) {
        if (!this.host.jumpHost) {
            this.host.jumpHost = { enabled, mode: 'existing', port: 22, authType: 'none' };
        }
        this.host.jumpHost.enabled = enabled;
        if (enabled && !this.jumpHops.length)
            this.jumpHops = [this.newHop()];
    }
    /**
     * Full connection path, first hop first — the same rules the plugin uses to connect
     * (resolveJumpStep): the rows of the list, and if the first row is a host from the
     * list, the jump hosts from that host's own settings before it; a host met twice ends the chain.
     */
    get jumpChain() {
        const hops = [];
        let inheritedFrom = null;
        let loop = null;
        const label = (user, host, port) => `${user || 'user'}@${host}${port && Number(port) !== 22 ? `:${port}` : ''}`;
        const visited = new Set(this.host.id ? [this.host.id] : []);
        // the same hop rules as when connecting (resolveJumpStep); hops are met target side first
        const walk = (owner, depth, inherited) => {
            var _a;
            if (depth > 16)
                return;
            const step = resolveJumpStep(owner, this.allHosts, visited);
            if (!step)
                return;
            if (step.kind === 'unselected') {
                hops.unshift({ label: 'Select jump host', inline: false, inherited: !!inherited });
                return;
            }
            if (step.kind === 'missing') {
                hops.unshift({ label: 'Jump host not found', inline: false, inherited: !!inherited });
                return;
            }
            if (step.kind === 'loop') {
                loop = step.host.name;
                return;
            }
            const jh = step.existing;
            if (jh) {
                hops.unshift({ label: label(jh.username, jh.host, jh.port), inline: false, inherited: !!inherited });
                if (!step.ownList && ((_a = jh.jumpHost) === null || _a === void 0 ? void 0 : _a.enabled)) {
                    // continues with the jump host's own settings
                    inheritedFrom = inheritedFrom !== null && inheritedFrom !== void 0 ? inheritedFrom : jh.name;
                    walk(step.node, depth + 1, jh.name);
                    return;
                }
            }
            else {
                const n = step.node;
                hops.unshift({ label: n.host ? label(n.username, n.host, n.port) : 'Jump host', inline: true, inherited: !!inherited });
            }
            walk(step.node, depth + 1, inherited);
        };
        walk({ id: this.host.id, jumpHost: this.buildJumpConfig() }, 0, null);
        return { hops, loop, inheritedFrom };
    }
    get targetHostLabel() {
        var _a;
        const port = (_a = this.host.port) !== null && _a !== void 0 ? _a : 22;
        return `${this.host.username || 'user'}@${this.host.host || 'target'}${Number(port) !== 22 ? `:${port}` : ''}`;
    }
    /** Tags the host gets from its group (shown under the Tags field) */
    get groupTags() {
        const group = this.groups.find(g => g.id === this.host.groupId);
        return normalizeTags(group === null || group === void 0 ? void 0 : group.tags);
    }
    parseTags(value) {
        this.host.tags = value.split(',').map(t => t.trim()).filter(t => t);
    }
    save() {
        var _a, _b, _c, _d, _e, _f;
        return __awaiter(this, void 0, void 0, function* () {
            if (!this.isValid)
                return;
            if (this.bulkHosts.length <= 1) {
                this.parseTags((_a = this.tagsText) !== null && _a !== void 0 ? _a : '');
            }
            const jumpEnabled = this.host.type === 'ssh' && !!((_b = this.host.jumpHost) === null || _b === void 0 ? void 0 : _b.enabled);
            const jumpCredentials = this.buildJumpCredentials();
            if (this.bulkHosts.length <= 1 && this.host.type === 'ssh' && this.host.jumpHost) {
                this.host.jumpHost = (_c = this.buildJumpConfig(jumpEnabled)) !== null && _c !== void 0 ? _c : Object.assign(Object.assign({}, this.host.jumpHost), { enabled: false });
            }
            // jump host credentials are kept even while the jump host is switched off
            const credentialsToSave = Object.assign(Object.assign({}, this.credentials), { jumpHost: this.host.type === 'ssh' ? jumpCredentials : undefined });
            const hasJumpCredentials = this.host.type === 'ssh' && this.jumpHops.some(row => { var _a; return row.mode === 'manual' && ((_a = row.creds.authType) !== null && _a !== void 0 ? _a : 'none') !== 'none'; });
            const hasCredentials = this.vaultEnabled && (this.credentials.authType !== 'none' || hasJumpCredentials);
            if (this.bulkHosts.length > 1) {
                for (const host of this.bulkHosts) {
                    // keep each host's own jump host credentials, only the host login is replaced
                    const own = this.vaultEnabled ? yield this.manager.getCredentials(host.id) : null;
                    const merged = Object.assign(Object.assign({}, this.credentials), { jumpHost: own === null || own === void 0 ? void 0 : own.jumpHost });
                    const keep = this.vaultEnabled && (merged.authType !== 'none' || ((_e = (_d = merged.jumpHost) === null || _d === void 0 ? void 0 : _d.authType) !== null && _e !== void 0 ? _e : 'none') !== 'none' || !!((_f = merged.jumpHost) === null || _f === void 0 ? void 0 : _f.jumpHost));
                    this.manager.updateHost(host.id, { username: this.host.username, hasCredentials: keep });
                    if (this.vaultEnabled) {
                        if (keep)
                            yield this.manager.saveCredentials(host.id, merged);
                        else
                            yield this.manager.deleteCredentials(host.id);
                    }
                }
                this.activeModal.close();
                return;
            }
            if (this.editMode && this.host.id) {
                this.manager.updateHost(this.host.id, Object.assign(Object.assign({}, this.host), { hasCredentials }));
                if (this.vaultEnabled) {
                    if (hasCredentials)
                        yield this.manager.saveCredentials(this.host.id, credentialsToSave);
                    else
                        yield this.manager.deleteCredentials(this.host.id);
                }
            }
            else {
                const newHost = this.manager.addHost(Object.assign(Object.assign({}, this.host), { hasCredentials }));
                if (this.vaultEnabled) {
                    if (hasCredentials)
                        yield this.manager.saveCredentials(newHost.id, credentialsToSave);
                    else
                        yield this.manager.deleteCredentials(newHost.id);
                }
            }
            this.activeModal.close();
        });
    }
    cancel() {
        this.activeModal.dismiss();
    }
    onEscape() {
        this.cancel();
    }
};
HostEditorComponent.ctorParameters = () => [
    { type: ng_bootstrap_.NgbActiveModal },
    { type: ConnectionManagerService }
];
HostEditorComponent.propDecorators = {
    onEscape: [{ type: core_.HostListener, args: ['keydown.escape',] }]
};
HostEditorComponent = __decorate([
    (0,core_.Component)({
        selector: 'host-editor',
        template: (hostEditor_component_namespaceFn()),
        styles: [(components_hostEditor_component_namespaceFn())]
    }),
    __metadata("design:paramtypes", [ng_bootstrap_.NgbActiveModal,
        ConnectionManagerService])
], HostEditorComponent);


;// ./src/components/groupEditor.component.ts





// the palette moved to ../groupColors (the service needs it too); re-exported so imports stay the same


let GroupEditorComponent = class GroupEditorComponent {
    get dialogGlow() {
        return cmGroupColor(this.group.color);
    }
    constructor(activeModal, manager) {
        this.activeModal = activeModal;
        this.manager = manager;
        this.editMode = false;
        this.group = {
            name: '',
            color: '',
        };
        /** Tags as typed in the editor; parsed into group.tags on save */
        this.tagsText = '';
        this.colorPresets = [
            '#e74c3c', '#e67e22', '#f1c40f',
            '#2ecc71', '#1abc9c', '#3498db',
            '#9b59b6', '#e91e63', '#607d8b',
        ];
        this.palette = CM_GROUP_PALETTE;
    }
    ngOnInit() {
        this.tagsText = normalizeTags(this.group.tags).join(', ');
    }
    isPaletteColor(key) {
        return !!cmGroupColor(key);
    }
    get isValid() {
        var _a;
        return !!((_a = this.group.name) === null || _a === void 0 ? void 0 : _a.trim());
    }
    save() {
        if (!this.isValid)
            return;
        const tags = normalizeTags(this.tagsText);
        if (this.editMode && this.group.id) {
            this.manager.updateGroup(this.group.id, Object.assign(Object.assign({}, this.group), { tags }));
        }
        else {
            const created = this.manager.addGroup(this.group.name, this.group.color);
            if (tags.length)
                this.manager.updateGroup(created.id, { tags });
        }
        this.activeModal.close();
    }
    cancel() {
        this.activeModal.dismiss();
    }
};
GroupEditorComponent.ctorParameters = () => [
    { type: ng_bootstrap_.NgbActiveModal },
    { type: ConnectionManagerService }
];
GroupEditorComponent.propDecorators = {
    dialogGlow: [{ type: core_.HostBinding, args: ['style.--dialog-glow',] }]
};
GroupEditorComponent = __decorate([
    (0,core_.Component)({
        selector: 'group-editor',
        template: (groupEditor_component_namespaceFn()),
        styles: ["\n        .modal-close { margin-left: auto; padding: 4px 8px; line-height: 1; font-size: 1.15rem; color: color-mix(in srgb, var(--bs-body-color) 80%, transparent); background: transparent; border: 1px solid transparent; }\n        .modal-close:hover, .modal-close:focus-visible { color: var(--bs-body-color); background: color-mix(in srgb, var(--bs-body-color) 10%, transparent); }\n        .form-control, .form-select { border: 1px solid color-mix(in srgb, var(--bs-body-color) 28%, transparent); background-color: color-mix(in srgb, var(--bs-body-color) 4%, var(--bs-body-bg)); color: var(--bs-body-color); }\n        .form-control:focus, .form-select:focus { border-color: var(--bs-primary); box-shadow: 0 0 0 0.2rem rgba(var(--bs-primary-rgb), 0.15); }\n        .form-control::placeholder { color: color-mix(in srgb, var(--bs-body-color) 55%, transparent); }\n        :host { display: block; border-radius: var(--bs-modal-border-radius, 0.5rem); box-shadow: 0 0 48px -10px color-mix(in srgb, var(--dialog-glow, var(--bs-primary)) 45%, transparent), 0 24px 60px -28px color-mix(in srgb, var(--dialog-glow, var(--bs-primary)) 60%, transparent); transition: box-shadow 0.25s ease; }\n    "]
    }),
    __metadata("design:paramtypes", [ng_bootstrap_.NgbActiveModal,
        ConnectionManagerService])
], GroupEditorComponent);


;// ./src/components/multiExecTab.component.ts
var MultiExecTabComponent_1;





/** @hidden */
let MultiExecTabComponent = MultiExecTabComponent_1 = class MultiExecTabComponent extends external_tabby_core_.BaseTabComponent {
    constructor(injector, manager) {
        super(injector);
        this.manager = manager;
        this.hosts = [];
        this.panes = [];
        this.targetIds = new Set();
        this.broadcastFocused = false;
        this.toolbarPinned = true;
        this.isConnecting = false;
        // ─── Drag & drop ───────────────────────────────────────────────────────────
        this.isDragOver = false;
        this.draggedPaneIndex = null;
        this.dragOverPaneIndex = null;
        this.paneBodySub = null;
        this.autoScrollTimer = null;
        this.resizeTimer = null;
        this.focusSubs = [];
        this.onDocumentFocusChange = () => { setTimeout(() => this.syncPaneFocus(), 0); };
        /** A broadcast paste (its confirmation) is in progress — extra paste hotkeys are ignored */
        this.pasting = false;
        /** When the last broadcast paste started: the same keystroke can arrive both as our own keydown and as Tabby's paste hotkey */
        this.lastPasteAt = 0;
        // ─── Add host search ────────────────────────────────────────────────────────
        this.addHostQuery = '';
        this.addHostFocused = false;
        this.addHostHighlightIndex = -1;
        this.title = 'MultiExec';
        this.icon = 'fas fa-broadcast-tower';
        this.hotkeys = injector.get(external_tabby_core_.HotkeysService);
        this.platform = injector.get(external_tabby_core_.PlatformService);
        this.hostApp = injector.get(external_tabby_core_.HostAppService);
    }
    ngOnInit() {
        return __awaiter(this, void 0, void 0, function* () {
            this.isConnecting = true;
            for (const host of this.hosts) {
                const tab = yield this.manager.createTerminalTab(host);
                if (!tab)
                    continue;
                this.panes.push({ host, tab, followBottom: true, attached: false });
                this.targetIds.add(host.id);
            }
            this.isConnecting = false;
        });
    }
    ngAfterViewInit() {
        this.paneBodySub = this.paneBodies.changes.subscribe(() => {
            this.attachTerminals();
        });
        if (this.paneBodies.length > 0) {
            this.attachTerminals();
        }
        MultiExecTabComponent_1.instances.push(this);
        // The embedded terminals are not Tabby tabs, so Tabby never blurs them. Tabby's terminal
        // reacts to hotkeys (paste, Ctrl+C, copy…) whenever its hasFocus is set, so a pane gets it
        // only while this tab is active and the caret is in that pane's terminal.
        document.addEventListener('focusin', this.onDocumentFocusChange);
        document.addEventListener('focusout', this.onDocumentFocusChange);
        this.focusSubs.push(this.focused$.subscribe(() => this.syncPaneFocus()), this.blurred$.subscribe(() => this.syncPaneFocus()), this.hotkeys.hotkey$.subscribe(hotkey => {
            if (hotkey === 'paste' && this.hasFocus && this.broadcastFocused && !this.panes.some(p => p.tab.hasFocus)) {
                this.broadcastPaste();
            }
        }));
        this.autoScrollTimer = setInterval(() => {
            this.panes.forEach(pane => {
                try {
                    const frontend = pane.tab.frontend;
                    const xterm = frontend === null || frontend === void 0 ? void 0 : frontend.xterm;
                    if (!xterm)
                        return;
                    // Keep cursor visible even when terminal doesn't have DOM focus
                    if (xterm.options.cursorInactiveStyle !== 'block') {
                        xterm.options.cursorInactiveStyle = 'block';
                    }
                    // Detect overflow: if .xterm is taller than its parent .content,
                    // the cell height updated after fitAddon ran (stale-dimensions bug).
                    // Re-trigger fitAddon to compute the correct row count.
                    const xtermEl = xterm.element;
                    const contentEl = xtermEl === null || xtermEl === void 0 ? void 0 : xtermEl.parentElement;
                    if (xtermEl && contentEl && xtermEl.offsetHeight > contentEl.offsetHeight + 2) {
                        this.scheduleResize(40);
                        return;
                    }
                    if (!pane.followBottom)
                        return;
                    frontend.scrollToBottom();
                }
                catch ( /* ignore */_a) { /* ignore */ }
            });
        }, 150);
    }
    attachTerminals() {
        const containers = this.paneBodies.toArray();
        this.panes.forEach((pane, i) => {
            const container = containers[i];
            if (!container)
                return;
            if (!pane.attached) {
                this.attachPane(pane, container);
            }
            else {
                pane.container = container;
            }
        });
    }
    attachPane(pane, container) {
        const containerEl = container.element.nativeElement;
        const paneEl = containerEl.closest('.me-pane');
        const panesEl = containerEl.closest('.me-panes');
        if (panesEl) {
            panesEl.style.gridAutoRows = 'minmax(0, 1fr)';
            panesEl.style.gridAutoColumns = 'minmax(0, 1fr)';
        }
        if (paneEl) {
            paneEl.style.minWidth = '0';
            paneEl.style.minHeight = '0';
            paneEl.style.width = '100%';
            paneEl.style.height = '100%';
        }
        containerEl.style.display = 'contents';
        containerEl.style.flex = '0 0 auto';
        containerEl.style.width = 'auto';
        containerEl.style.height = 'auto';
        containerEl.style.minHeight = '0';
        containerEl.style.minWidth = '0';
        containerEl.style.overflow = 'visible';
        if (!pane.attached) {
            pane.tab.insertIntoContainer(container);
            pane.attached = true;
            pane.container = container;
            const frontendReady = pane.tab.frontendReady;
            if (frontendReady === null || frontendReady === void 0 ? void 0 : frontendReady.subscribe) {
                frontendReady.subscribe(() => {
                    if (!this.panes.includes(pane))
                        return;
                    this.syncPaneFocus();
                    pane.tab.emitVisibility(true);
                    this.normalizePaneLayout(pane);
                    this.setupScrollTracking(pane);
                    this.fitPane(pane);
                });
            }
            setTimeout(() => {
                if (!this.panes.includes(pane))
                    return;
                pane.tab.emitFocused();
                this.syncPaneFocus();
                pane.tab.emitVisibility(true);
                this.normalizePaneLayout(pane);
                this.setupScrollTracking(pane);
                this.fitPane(pane);
            }, 0);
            setTimeout(() => {
                if (!this.panes.includes(pane))
                    return;
                pane.tab.emitVisibility(true);
                this.fitPane(pane);
            }, 300);
        }
        else {
            pane.container = container;
            this.normalizePaneLayout(pane);
        }
        setTimeout(() => this.fitPane(pane), 80);
    }
    /** Lets the terminal shrink inside the grid cell (min-size 0, full width/height) */
    normalizePaneLayout(pane) {
        var _a;
        try {
            const xtermEl = (_a = pane.tab.frontend) === null || _a === void 0 ? void 0 : _a.xterm.element;
            if (!xtermEl)
                return;
            const paneEl = xtermEl.closest('.me-pane');
            let containerEl = xtermEl.parentElement;
            while (containerEl && !containerEl.classList.contains('me-pane-body') && !containerEl.classList.contains('me-pane')) {
                containerEl = containerEl.parentElement;
            }
            if (!containerEl && paneEl)
                containerEl = paneEl;
            if (!containerEl)
                return;
            const tabEl = (paneEl !== null && paneEl !== void 0 ? paneEl : containerEl).querySelector('ssh-tab, telnet-tab, serial-tab, base-terminal-tab, [class*="-tab"]');
            const contentEl = (paneEl !== null && paneEl !== void 0 ? paneEl : containerEl).querySelector('.content');
            for (const el of [paneEl, containerEl, tabEl, contentEl]) {
                if (!el)
                    continue;
                el.style.minWidth = '0';
                el.style.minHeight = '0';
                el.style.width = '100%';
                el.style.overflow = 'hidden';
            }
            if (paneEl)
                paneEl.style.height = '100%';
            if (tabEl) {
                tabEl.style.display = 'flex';
                tabEl.style.flex = '1 1 auto';
                tabEl.style.flexDirection = 'column';
            }
            if (contentEl) {
                contentEl.style.display = 'flex';
                contentEl.style.flex = '1 1 auto';
                contentEl.style.flexDirection = 'column';
            }
        }
        catch ( /* ignore */_b) { /* ignore */ }
    }
    setupScrollTracking(pane) {
        if (pane.cleanupScroll)
            return; // already set up, skip
        let attempts = 0;
        const trySetup = () => {
            var _a;
            if (pane.cleanupScroll)
                return; // set up by another caller meanwhile
            const xterm = (_a = pane.tab.frontend) === null || _a === void 0 ? void 0 : _a.xterm;
            if (!xterm) {
                // First attempt: subscribe to frontendReady if available
                if (attempts === 0) {
                    const fr = pane.tab.frontendReady;
                    if (fr === null || fr === void 0 ? void 0 : fr.subscribe) {
                        fr.subscribe(() => setTimeout(() => trySetup(), 0));
                    }
                }
                // Always poll as fallback (covers dynamically added panes)
                attempts++;
                if (attempts < 50)
                    setTimeout(trySetup, 100);
                return;
            }
            const xtermEl = xterm.element;
            if (!xtermEl)
                return;
            // Detect user scrolling UP via wheel → disable auto-follow
            const onWheel = (e) => {
                if (e.deltaY < 0)
                    pane.followBottom = false;
            };
            // Touch: finger moving down = scrolling up in content
            let touchStartY = 0;
            const onTouchStart = (e) => {
                var _a, _b;
                touchStartY = (_b = (_a = e.touches[0]) === null || _a === void 0 ? void 0 : _a.clientY) !== null && _b !== void 0 ? _b : 0;
            };
            const onTouchMove = (e) => {
                var _a, _b;
                const currentY = (_b = (_a = e.touches[0]) === null || _a === void 0 ? void 0 : _a.clientY) !== null && _b !== void 0 ? _b : 0;
                if (currentY > touchStartY)
                    pane.followBottom = false;
            };
            xtermEl.addEventListener('wheel', onWheel, { passive: true });
            xtermEl.addEventListener('touchstart', onTouchStart, { passive: true });
            xtermEl.addEventListener('touchmove', onTouchMove, { passive: true });
            // Re-enable follow when user scrolls back to bottom
            xterm.onScroll((newViewportY) => {
                var _a, _b, _c;
                const baseY = (_c = (_b = (_a = xterm.buffer) === null || _a === void 0 ? void 0 : _a.active) === null || _b === void 0 ? void 0 : _b.baseY) !== null && _c !== void 0 ? _c : newViewportY;
                if (newViewportY >= baseY)
                    pane.followBottom = true;
            });
            pane.cleanupScroll = () => {
                xtermEl.removeEventListener('wheel', onWheel);
                xtermEl.removeEventListener('touchstart', onTouchStart);
                xtermEl.removeEventListener('touchmove', onTouchMove);
            };
        };
        trySetup();
    }
    triggerResize() {
        const delays = [80, 250, 700];
        for (const delay of delays)
            this.scheduleResize(delay);
        setTimeout(() => { var _a, _b; return (_b = (_a = this.broadcastCapture) === null || _a === void 0 ? void 0 : _a.nativeElement) === null || _b === void 0 ? void 0 : _b.focus(); }, 700);
    }
    /** Debounced window resize + fit of all panes */
    scheduleResize(delay = 0) {
        if (this.resizeTimer)
            clearTimeout(this.resizeTimer);
        this.resizeTimer = setTimeout(() => {
            this.resizeTimer = null;
            window.dispatchEvent(new Event('resize'));
            this.fitAllPanes();
        }, delay);
    }
    /**
     * Sizes the xterm parent to the pane height minus header/toolbar, then runs fitAddon.
     * Shared by fitPane() and fitAllPanes().
     */
    fitPaneFrontend(pane) {
        var _a, _b, _c;
        const frontend = pane.tab.frontend;
        if (!(frontend === null || frontend === void 0 ? void 0 : frontend.fitAddon) || !((_a = frontend === null || frontend === void 0 ? void 0 : frontend.xterm) === null || _a === void 0 ? void 0 : _a.element))
            return;
        const xtermEl = frontend.xterm.element;
        // Walk up to the pane; the ViewContainerRef anchor may be display: contents.
        const paneEl = xtermEl.closest('.me-pane');
        let containerEl = xtermEl.parentElement;
        while (containerEl && !containerEl.classList.contains('me-pane-body') && !containerEl.classList.contains('me-pane')) {
            containerEl = containerEl.parentElement;
        }
        if (!containerEl && paneEl)
            containerEl = paneEl;
        if (containerEl) {
            this.normalizePaneLayout(pane);
            const layoutEl = paneEl !== null && paneEl !== void 0 ? paneEl : containerEl;
            const header = layoutEl.querySelector('.me-pane-header');
            const toolbar = layoutEl.querySelector('terminal-toolbar, .terminal-toolbar');
            const headerH = containerEl.classList.contains('me-pane') ? ((_b = header === null || header === void 0 ? void 0 : header.offsetHeight) !== null && _b !== void 0 ? _b : 0) : 0;
            const toolbarH = (_c = toolbar === null || toolbar === void 0 ? void 0 : toolbar.offsetHeight) !== null && _c !== void 0 ? _c : 0;
            const stableXtermParent = xtermEl.parentElement;
            if (stableXtermParent) {
                const baseHeight = containerEl.clientHeight || layoutEl.clientHeight;
                const nextHeight = Math.max(0, baseHeight - headerH - toolbarH);
                stableXtermParent.style.height = `${nextHeight}px`;
                stableXtermParent.style.maxHeight = `${nextHeight}px`;
                stableXtermParent.style.minHeight = '0';
                stableXtermParent.style.overflow = 'hidden';
            }
        }
        frontend.fitAddon.fit();
    }
    fitPane(pane) {
        try {
            this.fitPaneFrontend(pane);
        }
        catch ( /* ignore */_a) { /* ignore */ }
    }
    fitAllPanes() {
        for (const pane of this.panes) {
            try {
                this.fitPaneFrontend(pane);
            }
            catch ( /* ignore */_a) { /* ignore */ }
        }
    }
    ngOnDestroy() {
        var _a, _b, _c, _d;
        MultiExecTabComponent_1.instances = MultiExecTabComponent_1.instances.filter(i => i !== this);
        document.removeEventListener('focusin', this.onDocumentFocusChange);
        document.removeEventListener('focusout', this.onDocumentFocusChange);
        this.focusSubs.forEach(s => s.unsubscribe());
        if (this.autoScrollTimer)
            clearInterval(this.autoScrollTimer);
        if (this.resizeTimer)
            clearTimeout(this.resizeTimer);
        (_a = this.paneBodySub) === null || _a === void 0 ? void 0 : _a.unsubscribe();
        for (const pane of this.panes) {
            (_b = pane.cleanupScroll) === null || _b === void 0 ? void 0 : _b.call(pane);
            try {
                pane.tab.removeFromContainer();
                (_d = (_c = pane.tab.session) === null || _c === void 0 ? void 0 : _c.close) === null || _d === void 0 ? void 0 : _d.call(_c);
                pane.tab.destroy();
            }
            catch ( /* ignore */_e) { /* ignore */ }
        }
    }
    // ─── Host management ───────────────────────────────────────────────────────
    get availableHosts() {
        const inPanes = new Set(this.panes.map(p => p.host.id));
        return this.manager.getHosts().filter(h => !inPanes.has(h.id));
    }
    get addHostResults() {
        const q = this.addHostQuery.toLowerCase().trim();
        if (!q)
            return [];
        const groups = this.manager.getGroups();
        return this.availableHosts.filter(h => {
            var _a, _b, _c, _d, _e, _f;
            const groupName = (_b = (_a = groups.find(g => g.id === h.groupId)) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : '';
            return h.name.toLowerCase().includes(q) ||
                ((_c = h.host) !== null && _c !== void 0 ? _c : '').toLowerCase().includes(q) ||
                ((_d = h.username) !== null && _d !== void 0 ? _d : '').toLowerCase().includes(q) ||
                ((_e = h.type) !== null && _e !== void 0 ? _e : '').toLowerCase().includes(q) ||
                ((_f = h.notes) !== null && _f !== void 0 ? _f : '').toLowerCase().includes(q) ||
                groupName.toLowerCase().includes(q) ||
                (h.tags || []).some(tag => tag.toLowerCase().includes(q));
        });
    }
    onAddHostKeyDown(event) {
        const results = this.addHostResults;
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            this.addHostHighlightIndex = Math.min(this.addHostHighlightIndex + 1, results.length - 1);
        }
        else if (event.key === 'ArrowUp') {
            event.preventDefault();
            this.addHostHighlightIndex = Math.max(this.addHostHighlightIndex - 1, -1);
        }
        else if (event.key === 'Enter') {
            event.preventDefault();
            const idx = this.addHostHighlightIndex >= 0 ? this.addHostHighlightIndex : 0;
            const host = results[idx];
            if (host)
                this.selectAddHost(host);
        }
        else if (event.key === 'Escape') {
            this.addHostQuery = '';
            this.addHostFocused = false;
            this.addHostHighlightIndex = -1;
        }
        else {
            this.addHostHighlightIndex = -1;
        }
    }
    selectAddHost(host) {
        this.addHostQuery = '';
        this.addHostFocused = false;
        this.addHostHighlightIndex = -1;
        this.addHost(host);
    }
    onAddHostBlur() {
        setTimeout(() => {
            this.addHostFocused = false;
            this.addHostHighlightIndex = -1;
        }, 150);
    }
    /** Attaches a newly added pane as soon as its container is rendered */
    attachPaneWhenReady(pane, attempts = 0) {
        if (!this.panes.includes(pane) || pane.attached)
            return;
        const idx = this.panes.indexOf(pane);
        const container = this.paneBodies.toArray()[idx];
        if (container) {
            this.attachPane(pane, container);
            return;
        }
        if (attempts < 50)
            setTimeout(() => this.attachPaneWhenReady(pane, attempts + 1), 50);
    }
    getHostGroupColor(host) {
        const group = this.manager.getGroups().find(g => g.id === host.groupId);
        return group ? cmGroupColor(group.color) : null;
    }
    getHostGroupName(host) {
        var _a, _b;
        return (_b = (_a = this.manager.getGroups().find(g => g.id === host.groupId)) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : '';
    }
    removePane(pane) {
        var _a, _b, _c;
        const idx = this.panes.indexOf(pane);
        if (idx === -1)
            return;
        this.panes.splice(idx, 1);
        this.targetIds.delete(pane.host.id);
        (_a = pane.cleanupScroll) === null || _a === void 0 ? void 0 : _a.call(pane);
        try {
            pane.tab.removeFromContainer();
            (_c = (_b = pane.tab.session) === null || _b === void 0 ? void 0 : _b.close) === null || _c === void 0 ? void 0 : _c.call(_b);
            pane.tab.destroy();
        }
        catch ( /* ignore */_d) { /* ignore */ }
        this.triggerResize();
    }
    addHost(host) {
        return __awaiter(this, void 0, void 0, function* () {
            if (this.panes.some(p => p.host.id === host.id))
                return;
            const tab = yield this.manager.createTerminalTab(host);
            if (!tab)
                return;
            const pane = { host, tab, followBottom: true, attached: false };
            this.panes.push(pane);
            // Don't add to targetIds yet — wait until the session is open so that
            // a broadcast sent immediately after addHost() doesn't silently drop
            // because the terminal hasn't been attached / the SSH handshake isn't done.
            this.waitForSessionOpen(tab, host.id);
            // Scroll tracking: attachTerminals() fires via paneBodies.changes but may
            // expire before xterm is ready on slow connections. Re-try after session open.
            this.waitForXtermThenSetupScroll(pane);
            setTimeout(() => this.attachPaneWhenReady(pane), 0);
        });
    }
    waitForXtermThenSetupScroll(pane) {
        let attempts = 0;
        const timer = setInterval(() => {
            var _a, _b;
            attempts++;
            if (!this.panes.includes(pane)) {
                clearInterval(timer);
                return;
            }
            if (pane.cleanupScroll) {
                clearInterval(timer);
                return;
            }
            if ((_b = (_a = pane.tab.frontend) === null || _a === void 0 ? void 0 : _a.xterm) === null || _b === void 0 ? void 0 : _b.element) {
                clearInterval(timer);
                this.setupScrollTracking(pane);
            }
            if (attempts >= 150)
                clearInterval(timer); // give up after 30 s
        }, 200);
    }
    waitForSessionOpen(tab, hostId) {
        let done = false;
        tab.destroyed$.subscribe(() => { done = true; });
        const pollInterval = 200; // ms
        const maxAttempts = 150; // 30 s total
        let attempts = 0;
        const timer = setInterval(() => {
            attempts++;
            const session = tab.session;
            if (session === null || session === void 0 ? void 0 : session.open) {
                clearInterval(timer);
                this.targetIds.add(hostId);
                return;
            }
            if (done || attempts >= maxAttempts || !this.panes.some(p => p.host.id === hostId)) {
                clearInterval(timer);
            }
        }, pollInterval);
    }
    // ─── Grid layout ───────────────────────────────────────────────────────────
    trackByPane(index, pane) {
        var _a, _b;
        return (_b = (_a = pane === null || pane === void 0 ? void 0 : pane.tab) === null || _a === void 0 ? void 0 : _a.id) !== null && _b !== void 0 ? _b : pane === null || pane === void 0 ? void 0 : pane.host.id;
    }
    get gridStyle() {
        const n = this.panes.length;
        // Pick the column count from the window aspect ratio so cells stay close to square
        const usableWidth = Math.max(320, window.innerWidth || 0);
        const usableHeight = Math.max(240, (window.innerHeight || 0) - 110);
        const aspect = usableWidth / usableHeight;
        const cols = Math.max(1, Math.min(n || 1, Math.ceil(Math.sqrt((n || 1) * aspect))));
        const rows = Math.ceil(n / cols);
        return {
            'grid-template-columns': Array(cols).fill('minmax(0, 1fr)').join(' '),
            'grid-template-rows': Array(rows).fill('minmax(0, 1fr)').join(' '),
            'grid-auto-rows': 'minmax(0, 1fr)',
            'grid-auto-columns': 'minmax(0, 1fr)',
        };
    }
    // ─── Target management ─────────────────────────────────────────────────────
    isTarget(host) {
        return this.targetIds.has(host.id);
    }
    toggleTarget(host) {
        if (this.targetIds.has(host.id)) {
            this.targetIds.delete(host.id);
        }
        else {
            this.targetIds.add(host.id);
        }
    }
    selectAll() {
        this.panes.forEach(p => this.targetIds.add(p.host.id));
    }
    deselectAll() {
        this.targetIds.clear();
    }
    toggleToolbar() {
        var _a, _b, _c, _d, _e, _f, _g;
        this.toolbarPinned = !this.toolbarPinned;
        for (const pane of this.panes) {
            // Try Angular elementRef first, then internal _elementRef
            let el = (_d = (_b = (_a = pane.tab.elementRef) === null || _a === void 0 ? void 0 : _a.nativeElement) !== null && _b !== void 0 ? _b : (_c = pane.tab._elementRef) === null || _c === void 0 ? void 0 : _c.nativeElement) !== null && _d !== void 0 ? _d : null;
            // Fallback: walk up from xterm element to find the tab host element
            if (!el) {
                const xtermEl = (_f = (_e = pane.tab.frontend) === null || _e === void 0 ? void 0 : _e.xterm) === null || _f === void 0 ? void 0 : _f.element;
                if (xtermEl) {
                    let cur = xtermEl.parentElement;
                    while (cur && !cur.classList.contains('me-pane')) {
                        cur = cur.parentElement;
                    }
                    // tab element is a child of .me-pane (sibling of .me-pane-body)
                    el = (_g = cur === null || cur === void 0 ? void 0 : cur.querySelector('ssh-tab, telnet-tab, serial-tab, [class*="-tab"]')) !== null && _g !== void 0 ? _g : null;
                }
            }
            if (el)
                el.classList.toggle('toolbar-pinned', this.toolbarPinned);
        }
        setTimeout(() => this.fitAllPanes(), 100);
    }
    // ─── Broadcast keyboard input ───────────────────────────────────────────────
    onBroadcastKeyDown(event) {
        if (this.targetIds.size === 0)
            return;
        // Ctrl+V pastes on Windows / Linux like in any other app (Tabby's own paste hotkeys there are
        // Ctrl+Shift+V and Shift+Insert, which come through hotkey$). Without this Ctrl+V went out as ^V.
        if (this.hostApp.platform !== external_tabby_core_.Platform.macOS && event.ctrlKey && !event.altKey && !event.shiftKey && !event.metaKey
            && event.key.toLowerCase() === 'v') {
            event.preventDefault();
            this.broadcastPaste();
            return;
        }
        let data = null;
        if (event.ctrlKey && !event.altKey) {
            const k = event.key.toLowerCase();
            if (k.length === 1 && k >= 'a' && k <= 'z') {
                // Ctrl+Shift+letter is a Tabby hotkey on Windows / Linux (Ctrl+Shift+V paste, Ctrl+Shift+C copy),
                // not a control character — do not broadcast it
                if (!event.shiftKey)
                    data = String.fromCharCode(k.charCodeAt(0) - 96); // Ctrl+A=\x01 … Ctrl+Z=\x1a
            }
            else if (k === '[') {
                data = '\x1b';
            }
            else if (k === '\\') {
                data = '\x1c';
            }
            else if (k === ']') {
                data = '\x1d';
            }
            else if (k === '^' || k === '6') {
                data = '\x1e';
            }
            else if (k === '_' || k === '-') {
                data = '\x1f';
            }
        }
        else if (!event.ctrlKey && !event.altKey && !event.metaKey) {
            // Shift+PageUp/Down = scroll viewport in xterm — let pass through
            if (event.shiftKey && (event.key === 'PageUp' || event.key === 'PageDown'))
                return;
            switch (event.key) {
                case 'Enter':
                    data = '\r';
                    break;
                case 'Backspace':
                    data = '\x7f';
                    break;
                case 'Tab':
                    data = '\t';
                    break;
                case 'Escape':
                    data = '\x1b';
                    break;
                case 'Delete':
                    data = '\x1b[3~';
                    break;
                case 'ArrowUp':
                    data = event.shiftKey ? '\x1b[1;2A' : '\x1b[A';
                    break;
                case 'ArrowDown':
                    data = event.shiftKey ? '\x1b[1;2B' : '\x1b[B';
                    break;
                case 'ArrowRight':
                    data = event.shiftKey ? '\x1b[1;2C' : '\x1b[C';
                    break;
                case 'ArrowLeft':
                    data = event.shiftKey ? '\x1b[1;2D' : '\x1b[D';
                    break;
                case 'Home':
                    data = '\x1b[H';
                    break;
                case 'End':
                    data = '\x1b[F';
                    break;
                case 'PageUp':
                    data = '\x1b[5~';
                    break;
                case 'PageDown':
                    data = '\x1b[6~';
                    break;
                case 'F1':
                    data = '\x1bOP';
                    break;
                case 'F2':
                    data = '\x1bOQ';
                    break;
                case 'F3':
                    data = '\x1bOR';
                    break;
                case 'F4':
                    data = '\x1bOS';
                    break;
                case 'F5':
                    data = '\x1b[15~';
                    break;
                case 'F6':
                    data = '\x1b[17~';
                    break;
                case 'F7':
                    data = '\x1b[18~';
                    break;
                case 'F8':
                    data = '\x1b[19~';
                    break;
                case 'F9':
                    data = '\x1b[20~';
                    break;
                case 'F10':
                    data = '\x1b[21~';
                    break;
                case 'F11':
                    data = '\x1b[23~';
                    break;
                case 'F12':
                    data = '\x1b[24~';
                    break;
                default:
                    if (event.key.length === 1)
                        data = event.key;
            }
        }
        if (data !== null) {
            event.preventDefault();
            this.sendToTargets(data);
        }
    }
    /** hasFocus of each embedded terminal = this tab is active and the caret is in that terminal */
    syncPaneFocus() {
        var _a, _b;
        const active = document.activeElement;
        for (const pane of this.panes) {
            const xtermEl = (_b = (_a = pane.tab.frontend) === null || _a === void 0 ? void 0 : _a.xterm) === null || _b === void 0 ? void 0 : _b.element;
            // Tabby attaches the terminal only once it has focus — leave a pane alone until then
            if (!xtermEl)
                continue;
            pane.tab.hasFocus = this.hasFocus && !!active && xtermEl.contains(active);
        }
    }
    /** Right click on the broadcast row: paste or a menu with Paste, as the terminal "Right click" setting says */
    onBroadcastContextMenu(event) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            event.preventDefault();
            if (this.targetIds.size === 0)
                return;
            (_a = event.currentTarget) === null || _a === void 0 ? void 0 : _a.focus();
            if (this.config.store.terminal.rightClick === 'menu') {
                this.platform.popupContextMenu([{ label: 'Paste', click: () => this.broadcastPaste() }], event);
            }
            else {
                this.broadcastPaste();
            }
        });
    }
    /** Paste the clipboard once into every targeted terminal; multi-line text needs one confirmation */
    broadcastPaste() {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            if (this.pasting)
                return;
            if (Date.now() - this.lastPasteAt < 300)
                return;
            this.lastPasteAt = Date.now();
            const targets = () => this.panes.filter(p => { var _a; return this.targetIds.has(p.host.id) && ((_a = p.tab.session) === null || _a === void 0 ? void 0 : _a.open); });
            if (!targets().length)
                return;
            let data = this.platform.readClipboard();
            if (!data)
                return;
            // Same newline handling as Tabby's own paste
            data = this.hostApp.platform === external_tabby_core_.Platform.Windows ? data.replaceAll('\r\n', '\r') : data.replaceAll('\n', '\r');
            const terminalConfig = this.config.store.terminal;
            if (terminalConfig.replaceNewlinesWithSpacesOnPaste) {
                data = data.replace(/[\r\n]+/g, ' ');
            }
            if (terminalConfig.trimWhitespaceOnPaste && data.indexOf('\r') === data.length - 1) {
                data = data.substring(0, data.length - 1);
            }
            this.pasting = true;
            try {
                if (data.includes('\r') || data.includes('\n')) {
                    const lines = data.split(/\r\n|\r|\n/).filter(l => l.length > 0).length;
                    const count = targets().length;
                    const result = (yield this.platform.showMessageBox({
                        type: 'warning',
                        message: `Paste ${lines} line${lines !== 1 ? 's' : ''} into ${count} terminal${count !== 1 ? 's' : ''}?`,
                        detail: data.slice(0, 1000),
                        buttons: ['Paste', 'Cancel'],
                        defaultId: 0,
                        cancelId: 1,
                    })).response;
                    if (result === 1)
                        return;
                }
                for (const pane of targets()) {
                    let paneData = data;
                    const frontend = pane.tab.frontend;
                    if (terminalConfig.bracketedPaste && ((_a = frontend === null || frontend === void 0 ? void 0 : frontend.supportsBracketedPaste) === null || _a === void 0 ? void 0 : _a.call(frontend))) {
                        paneData = `\x1b[200~${paneData}\x1b[201~`;
                    }
                    ;
                    pane.tab.sendInput(paneData);
                }
            }
            finally {
                this.pasting = false;
            }
        });
    }
    // ─── External drop (host from connectionPanel) ─────────────────────────────
    sendToTargets(data) {
        var _a, _b;
        for (const pane of this.panes) {
            if (!this.targetIds.has(pane.host.id))
                continue;
            const session = pane.tab.session;
            if (!(session === null || session === void 0 ? void 0 : session.open))
                continue;
            // Стрелки и Home/End кодируются по режиму терминала ЭТОЙ панели, как это делает xterm.js:
            // если программа включила application cursor keys (vim, htop, mc и т.п.) — ESC O x, иначе ESC [ x
            let paneData = data;
            if (/^\x1b\[[ABCDHF]$/.test(data)) {
                const xterm = (_a = pane.tab.frontend) === null || _a === void 0 ? void 0 : _a.xterm;
                if ((_b = xterm === null || xterm === void 0 ? void 0 : xterm.modes) === null || _b === void 0 ? void 0 : _b.applicationCursorKeysMode)
                    paneData = '\x1bO' + data[2];
            }
            ;
            pane.tab.sendInput(paneData);
        }
    }
    onLayoutDragOver(event) {
        if (this.draggedPaneIndex !== null)
            return;
        event.preventDefault();
        this.isDragOver = true;
    }
    onLayoutDragLeave(event) {
        const related = event.relatedTarget;
        const current = event.currentTarget;
        if (!related || !(current === null || current === void 0 ? void 0 : current.contains(related))) {
            this.isDragOver = false;
        }
    }
    onLayoutDrop(event) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            if (this.draggedPaneIndex !== null)
                return;
            event.preventDefault();
            this.isDragOver = false;
            const hostId = (_a = event.dataTransfer) === null || _a === void 0 ? void 0 : _a.getData('text/plain');
            if (!hostId)
                return;
            const host = this.manager.getHosts().find(h => h.id === hostId);
            if (!host)
                return;
            if (this.panes.some(p => p.host.id === hostId))
                return;
            yield this.addHost(host);
        });
    }
    // ─── Pane reorder drag ─────────────────────────────────────────────────────
    onPaneHeaderDragStart(event, index) {
        var _a;
        this.draggedPaneIndex = index;
        (_a = event.dataTransfer) === null || _a === void 0 ? void 0 : _a.setData('application/x-me-pane', String(index));
        event.stopPropagation();
    }
    onPaneDragOver(event, index) {
        if (this.draggedPaneIndex === null)
            return;
        event.preventDefault();
        event.stopPropagation();
        this.dragOverPaneIndex = index;
    }
    onPaneDragLeave() {
        this.dragOverPaneIndex = null;
    }
    onPaneDrop(event, targetIndex) {
        event.stopPropagation();
        const srcIdx = this.draggedPaneIndex;
        this.draggedPaneIndex = null;
        this.dragOverPaneIndex = null;
        if (srcIdx === null || srcIdx === targetIndex)
            return;
        const moved = this.panes.splice(srcIdx, 1)[0];
        this.panes.splice(targetIndex, 0, moved);
        this.scheduleResize(100);
    }
    onPaneDragEnd() {
        this.draggedPaneIndex = null;
        this.dragOverPaneIndex = null;
    }
    getHostIcon(host) {
        switch (host.type) {
            case 'ssh': return 'fas fa-terminal';
            case 'telnet': return 'fas fa-network-wired';
            case 'serial': return 'fas fa-plug';
            default: return 'fas fa-server';
        }
    }
};
MultiExecTabComponent.instances = [];
MultiExecTabComponent.ctorParameters = () => [
    { type: core_.Injector },
    { type: ConnectionManagerService }
];
MultiExecTabComponent.propDecorators = {
    hosts: [{ type: core_.Input }],
    broadcastCapture: [{ type: core_.ViewChild, args: ['broadcastCapture',] }],
    paneBodies: [{ type: core_.ViewChildren, args: ['paneBody', { read: core_.ViewContainerRef },] }]
};
MultiExecTabComponent = MultiExecTabComponent_1 = __decorate([
    (0,core_.Component)({
        selector: 'multi-exec-tab',
        template: (multiExecTab_component_namespaceFn()),
        styles: [(components_multiExecTab_component_namespaceFn())]
    }),
    __metadata("design:paramtypes", [core_.Injector,
        ConnectionManagerService])
], MultiExecTabComponent);


;// ./src/components/connectionPanel.component.ts












// Tabby hotkeys that keep working while the Home search field has focus
const HOME_SEARCH_TAB_ACTIONS = {
    'next-tab': 'nextTab',
    'previous-tab': 'previousTab',
    'next-mru-tab': 'nextMRUTab',
    'previous-mru-tab': 'previousMRUTab',
    'toggle-last-tab': 'toggleLastTab',
    'reopen-tab': 'reopenLastTab',
};
// Compact card width: shared across Home instances; reset only when the plugin runtime restarts.
const homeCompactSizing = {
    width: 0,
    canvas: null,
    measurements: new Map(),
};
/**
 * Single selection model shared by checkboxes, Cmd/Ctrl+Click, Shift+Click,
 * the context menu, Connect, bulk Edit and MultiExec.
 */
class HostSelectionStore {
    constructor() {
        this.selectedHostIds = new Set();
        this.activeHostId = null;
        this.lastSelectedHostId = null;
    }
    clear() {
        this.selectedHostIds.clear();
        this.activeHostId = null;
        this.lastSelectedHostId = null;
    }
    selectOnly(hostId) {
        this.selectedHostIds.clear();
        this.selectedHostIds.add(hostId);
        this.activeHostId = hostId;
        this.lastSelectedHostId = hostId;
    }
    toggle(hostId) {
        if (this.selectedHostIds.has(hostId)) {
            this.selectedHostIds.delete(hostId);
            if (this.activeHostId === hostId)
                this.activeHostId = null;
        }
        else {
            this.selectedHostIds.add(hostId);
        }
    }
    select(ids, additive = false) {
        if (!additive)
            this.selectedHostIds.clear();
        ids.forEach(id => this.selectedHostIds.add(id));
    }
    prune(existingIds) {
        for (const id of [...this.selectedHostIds]) {
            if (!existingIds.has(id))
                this.selectedHostIds.delete(id);
        }
        if (this.activeHostId && !existingIds.has(this.activeHostId))
            this.activeHostId = null;
        if (this.lastSelectedHostId && !existingIds.has(this.lastSelectedHostId))
            this.lastSelectedHostId = null;
    }
}
let ConnectionPanelComponent = class ConnectionPanelComponent extends external_tabby_core_.BaseTabComponent {
    constructor(injector, manager, ngbModal, zone, app) {
        super(injector);
        this.injector = injector;
        this.manager = manager;
        this.ngbModal = ngbModal;
        this.zone = zone;
        this.app = app;
        this.searchQuery = '';
        this.groups = [];
        this.hosts = [];
        this.selectedGroup = null;
        // ─── Keyboard nav ──────────────────────────────────────────────────────────
        this.selectedSearchIndex = -1;
        // ─── Search suggestions ────────────────────────────────────────────────────
        this.searchSuggestions = [
            { label: 'type:ssh', hint: 'SSH connections', icon: 'fas fa-terminal', section: 'Filters' },
            { label: 'type:telnet', hint: 'Telnet connections', icon: 'fas fa-network-wired', section: 'Filters' },
            { label: 'type:serial', hint: 'Serial connections', icon: 'fas fa-plug', section: 'Filters' },
            { label: 'name:', hint: 'Filter by name', icon: 'fas fa-id-badge', section: 'Filters' },
            { label: 'user:', hint: 'Filter by username', icon: 'fas fa-user', section: 'Filters' },
            { label: 'tag:', hint: 'Filter by tag', icon: 'fas fa-tag', section: 'Filters' },
            { label: 'group:', hint: 'Filter by group', icon: 'fas fa-folder', section: 'Filters' },
            { label: '&&', hint: 'Match ALL terms', icon: 'fas fa-check-double', section: 'Operators' },
            { label: '||', hint: 'Match ANY term', icon: 'fas fa-code-branch', section: 'Operators' },
        ];
        this.showSuggestions = false;
        this.suggestionIndex = 0;
        /** an item was picked with the arrow keys (then Enter applies a value instead of connecting) */
        this.suggestionNavigated = false;
        // ─── Sort ──────────────────────────────────────────────────────────────────
        this.sortMode = this.loadSortMode();
        // ─── Connection status ─────────────────────────────────────────────────────
        this.hostStatuses = {};
        this.isCheckingStatus = false;
        // ─── Selection mode ────────────────────────────────────────────────────────
        this.selection = new HostSelectionStore();
        this.selectionMode = false;
        this.selectedHostIds = this.selection.selectedHostIds;
        this.contextMenuEl = null;
        // ─── MultiExec ─────────────────────────────────────────────────────────────
        this.multiExecMode = false;
        this.multiExecCommand = '';
        this.multiExecTargetIds = new Set();
        // ─── Drag & drop ───────────────────────────────────────────────────────────
        this.draggedHost = null;
        /** Group being dragged to a new place among the groups */
        this.draggedGroup = null;
        this.dragOverHostId = null;
        this.dragOverGroupId = null;
        // ─── Recent / submenus ─────────────────────────────────────────────────────
        this.recentExpanded = false;
        this.openGroupMenu = null;
        this.submenuKey = null;
        this.homeSearchKeyEvent = null;
        this.homeSearchCommandHandled = false;
        this.homePanelDisposed = false;
        this.hotkeys = injector.get(external_tabby_core_.HotkeysService);
        this.platform = injector.get(external_tabby_core_.PlatformService);
        this.viewMode = this.loadViewMode();
        this.title = 'Tabby Home';
        this.icon = 'fas fa-server';
    }
    get panelElement() {
        try {
            return this.injector.get(core_.ElementRef).nativeElement;
        }
        catch (_a) {
            return null;
        }
    }
    get activeHostId() {
        return this.selection.activeHostId;
    }
    set activeHostId(value) {
        this.selection.activeHostId = value;
    }
    get lastSelectedHostId() {
        return this.selection.lastSelectedHostId;
    }
    set lastSelectedHostId(value) {
        this.selection.lastSelectedHostId = value;
    }
    ngOnInit() {
        this.refresh();
        // Tabby ignores hotkeys while a text input is focused, so tab navigation
        // (Ctrl+Tab, Ctrl+Shift+Tab, tab-N, new/close tab) is handled here for the search field.
        const navigationSub = this.hotkeys.unfilteredHotkey$.subscribe(hotkey => {
            var _a;
            const search = (_a = this.searchInput) === null || _a === void 0 ? void 0 : _a.nativeElement;
            if (!this.isHomeSearchFocused(search))
                return;
            const action = HOME_SEARCH_TAB_ACTIONS[hotkey];
            const numbered = /^tab-([1-9][0-9]*)$/.exec(hotkey);
            if (!action && !numbered && hotkey !== 'new-tab' && hotkey !== 'close-tab')
                return;
            if (this.homeSearchKeyEvent) {
                this.homeSearchCommandHandled = true;
                this.homeSearchKeyEvent.preventDefault();
            }
            // Leave focus intact until all normal (filtered) subscribers have run.
            Promise.resolve().then(() => {
                if (!this.isHomeSearchFocused(search))
                    return;
                if (hotkey === 'close-tab') {
                    this.app.closeTab(this, true);
                }
                else if (hotkey === 'new-tab') {
                    this.openNewTerminalTab();
                }
                else if (action && typeof this.app[action] === 'function') {
                    this.app[action]();
                }
                else if (numbered) {
                    const tab = this.app.tabs[Number(numbered[1]) - 1];
                    if (tab)
                        this.app.selectTab(tab);
                }
            });
        });
        const focusSub = this.focused$.subscribe(() => {
            this.refresh();
            this.scheduleHomeSearchFocus();
        });
        this.destroyed$.subscribe(() => {
            this.homePanelDisposed = true;
            clearTimeout(this.homeSearchFocusTimer);
            navigationSub.unsubscribe();
            focusSub.unsubscribe();
        });
    }
    ngAfterViewInit() {
        var _a;
        // Initial activation can precede ngOnInit's focused$ subscription.
        // ViewChild is now available, so seed focus independently of that event.
        this.scheduleHomeSearchFocus();
        // Compact card width depends on the font metrics: re-measure once web fonts are loaded
        if ((_a = document.fonts) === null || _a === void 0 ? void 0 : _a.ready) {
            document.fonts.ready.then(() => {
                if (!this.homePanelDisposed)
                    this.zone.run(() => this.updateCompactCardWidth());
            });
        }
    }
    isHomeSearchFocused(search) {
        return this.app.activeTab === this && !!search && document.activeElement === search && !document.querySelector('.modal.show');
    }
    openNewTerminalTab() {
        try {
            // Same service as Tabby's built-in new-tab handler; tabby-local is loaded at runtime by Tabby
            this.injector.get(require('tabby-local').TerminalService).openTab();
        }
        catch (e) {
            console.error('[ConnectionManager] Could not open a new terminal tab', e);
        }
    }
    scheduleHomeSearchFocus() {
        clearTimeout(this.homeSearchFocusTimer);
        this.homeSearchFocusTimer = setTimeout(() => {
            var _a, _b;
            if (!this.homePanelDisposed)
                this.updateCompactCardWidth();
            if (this.homePanelDisposed || this.app.activeTab !== this || document.querySelector('.modal.show'))
                return;
            (_b = (_a = this.searchInput) === null || _a === void 0 ? void 0 : _a.nativeElement) === null || _b === void 0 ? void 0 : _b.focus();
        }, 50);
    }
    refresh() {
        var _a;
        this.groups = this.manager.getGroups();
        this.hosts = this.manager.getHosts();
        // Drop state that points to hosts which no longer exist
        const existingIds = new Set(this.hosts.map(h => h.id));
        this.hostStatuses = Object.fromEntries(Object.entries(this.hostStatuses).filter(([id]) => existingIds.has(id)));
        for (const id of [...this.multiExecTargetIds]) {
            if (!existingIds.has(id))
                this.multiExecTargetIds.delete(id);
        }
        if (this.selectedGroup) {
            this.selectedGroup = (_a = this.groups.find(g => g.id === this.selectedGroup.id)) !== null && _a !== void 0 ? _a : null;
        }
        if (this.searchQuery && this.selectedSearchIndex >= this.searchResults.length)
            this.selectedSearchIndex = -1;
        this.reconcileSelection();
        this.updateCompactCardWidth();
    }
    // ─── Navigation ────────────────────────────────────────────────────────────
    openGroup(group) {
        this.selectedGroup = group;
        this.searchQuery = '';
        this.selectedSearchIndex = -1;
        this.hideContextMenu();
    }
    backToRoot() {
        this.selectedGroup = null;
        this.searchQuery = '';
        this.selectedSearchIndex = -1;
        this.hideContextMenu();
    }
    onKeyDown(event) {
        var _a;
        if (event.defaultPrevented)
            return;
        const isActiveTab = this.app.activeTab === this || this.hasFocus;
        if (!isActiveTab || document.querySelector('.modal.show'))
            return;
        const target = event.target;
        const hostEl = this.panelElement;
        if (target && target !== document.body && !(hostEl && hostEl.contains(target)))
            return;
        const active = document.activeElement;
        const isTextInput = (active === null || active === void 0 ? void 0 : active.tagName) === 'INPUT' || (active === null || active === void 0 ? void 0 : active.tagName) === 'TEXTAREA' || (active === null || active === void 0 ? void 0 : active.isContentEditable);
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a' && !isTextInput) {
            event.preventDefault();
            this.selectAll();
            return;
        }
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f') {
            const searchEl = this.searchInput && this.searchInput.nativeElement;
            if (searchEl) {
                event.preventDefault();
                searchEl.focus();
                searchEl.select();
                return;
            }
        }
        if (event.key === 'Escape') {
            if (this.contextMenuEl) {
                event.preventDefault();
                this.hideContextMenu();
                return;
            }
            if (this.selectedHostIds.size > 0 && !isTextInput) {
                event.preventDefault();
                this.deselectAll();
                return;
            }
        }
        if ((event.key === 'Delete' || event.key === 'Backspace') && this.selectedHostIds.size > 0 && !isTextInput) {
            if (event.key === 'Delete') {
                event.preventDefault();
                this.deleteSelected();
                return;
            }
        }
        if (event.key === 'Enter' && this.selectedHostIds.size > 0 && !isTextInput) {
            event.preventDefault();
            this.connectSelected(false);
            return;
        }
        if (event.key === 'Backspace' && this.selectedGroup && !this.searchQuery) {
            // the empty Home search box counts as "nothing focused": Home focuses it on its own
            const inEmptySearch = active === ((_a = this.searchInput) === null || _a === void 0 ? void 0 : _a.nativeElement);
            if (((active === null || active === void 0 ? void 0 : active.tagName) === 'INPUT' || (active === null || active === void 0 ? void 0 : active.tagName) === 'TEXTAREA') && !inEmptySearch)
                return;
            event.preventDefault();
            this.backToRoot();
        }
    }
    onMouseUp(event) {
        if (event.button === 3 && this.selectedGroup) {
            event.preventDefault();
            this.backToRoot();
        }
    }
    onDocumentClick(event) {
        var _a;
        if (this.contextMenuEl && !((_a = this.contextMenuEl) === null || _a === void 0 ? void 0 : _a.contains(event.target))) {
            this.hideContextMenu();
        }
    }
    // ─── Search keyboard nav ───────────────────────────────────────────────────
    onSearchKeyDown(event) {
        // Recognize configured commands before the input's default action.
        // HotkeysService deduplicates the same event when it reaches document.
        this.homeSearchKeyEvent = event;
        this.homeSearchCommandHandled = false;
        try {
            this.hotkeys.pushKeyEvent('keydown', event);
        }
        finally {
            this.homeSearchKeyEvent = null;
        }
        if (this.homeSearchCommandHandled)
            return;
        if (event.key === 'Tab' && (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey))
            return;
        const suggestions = this.showSuggestions ? this.visibleSuggestions : [];
        if (suggestions.length) {
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                this.suggestionIndex = (this.suggestionIndex + 1) % suggestions.length;
                this.suggestionNavigated = true;
                return;
            }
            if (event.key === 'ArrowUp') {
                event.preventDefault();
                this.suggestionIndex = (this.suggestionIndex - 1 + suggestions.length) % suggestions.length;
                this.suggestionNavigated = true;
                return;
            }
            // Commands are always applied; for values (tag:, group:…) Enter still connects to the
            // first result unless a value was picked with the arrows — Tab always applies
            const applies = event.key === 'Tab' || (event.key === 'Enter' && (suggestions[0].kind === 'command' || this.suggestionNavigated));
            if (applies) {
                event.preventDefault();
                this.applySuggestion(suggestions[Math.min(this.suggestionIndex, suggestions.length - 1)]);
                return;
            }
            if (event.key === 'Escape') {
                event.preventDefault();
                this.showSuggestions = false;
                return;
            }
        }
        if (!this.searchQuery)
            return;
        const results = this.searchResults;
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            this.selectedSearchIndex = Math.min(this.selectedSearchIndex + 1, results.length - 1);
        }
        else if (event.key === 'ArrowUp') {
            event.preventDefault();
            this.selectedSearchIndex = Math.max(this.selectedSearchIndex - 1, 0);
        }
        else if (event.key === 'Enter') {
            event.preventDefault();
            const idx = this.selectedSearchIndex >= 0 ? this.selectedSearchIndex : 0;
            const host = results[idx];
            if (host)
                this.connect(host);
        }
        else if (!['Shift', 'Tab'].includes(event.key)) {
            this.selectedSearchIndex = -1;
        }
    }
    onSearchInput() {
        // any text change (typing, paste, cut, word delete) invalidates the keyboard selection
        this.selectedSearchIndex = -1;
        this.dropCommandSlash();
        this.updateSuggestions();
    }
    /**
     * "/tag:" typed by hand (instead of picking the command from the list) becomes "tag:",
     * so it works as a filter and the value suggestions open right away.
     */
    dropCommandSlash() {
        const q = this.searchQuery || '';
        const opIdx = Math.max(q.lastIndexOf('&&'), q.lastIndexOf('||'));
        let start = opIdx >= 0 ? opIdx + 2 : 0;
        while (start < q.length && q[start] === ' ')
            start++;
        if (!/^\/(tag|group|user|type|name):/i.test(q.slice(start)))
            return;
        this.searchQuery = q.slice(0, start) + q.slice(start + 1);
        setTimeout(() => {
            var _a;
            const input = (_a = this.searchInput) === null || _a === void 0 ? void 0 : _a.nativeElement;
            if (input && document.activeElement === input)
                input.setSelectionRange(input.value.length, input.value.length);
        }, 0);
    }
    updateSuggestions() {
        this.suggestionIndex = 0;
        this.suggestionNavigated = false;
        this.showSuggestions = this.visibleSuggestions.length > 0;
    }
    /**
     * What the user is typing at the end of the query (the part after the last && / ||):
     * "/ta" → a command, "tag:pr" → a value of a filter.
     */
    get suggestionContext() {
        const q = this.searchQuery || '';
        const opIdx = Math.max(q.lastIndexOf('&&'), q.lastIndexOf('||'));
        let start = opIdx >= 0 ? opIdx + 2 : 0;
        while (start < q.length && q[start] === ' ')
            start++;
        const segment = q.slice(start);
        const valueMatch = /^(tag|group|user|type):(.*)$/i.exec(segment);
        if (valueMatch) {
            return { kind: 'value', start, prefix: valueMatch[1].toLowerCase(), value: valueMatch[2] };
        }
        const slash = segment.lastIndexOf('/');
        if (slash >= 0 && /^[a-z&|:]*$/i.test(segment.slice(slash + 1))) {
            return { kind: 'command', start: start + slash, filter: segment.slice(slash + 1).toLowerCase() };
        }
        return null;
    }
    get visibleSuggestions() {
        var _a;
        const ctx = this.suggestionContext;
        if (!ctx)
            return [];
        if (ctx.kind === 'command') {
            return this.searchSuggestions
                .filter(s => !ctx.filter || s.label.toLowerCase().includes(ctx.filter))
                .map(s => (Object.assign(Object.assign({}, s), { kind: 'command' })));
        }
        const typed = ctx.value.trim().toLowerCase();
        const counts = new Map();
        const add = (value) => {
            var _a;
            const v = (value !== null && value !== void 0 ? value : '').trim();
            if (v)
                counts.set(v, ((_a = counts.get(v)) !== null && _a !== void 0 ? _a : 0) + 1);
        };
        for (const host of this.hosts) {
            if (ctx.prefix === 'tag')
                this.getHostTags(host).forEach(add);
            else if (ctx.prefix === 'group')
                add((_a = this.getHostGroup(host)) === null || _a === void 0 ? void 0 : _a.name);
            else if (ctx.prefix === 'user')
                add(host.username);
            else if (ctx.prefix === 'type')
                add(host.type);
        }
        if (ctx.prefix === 'group') {
            for (const g of this.groups)
                if (!counts.has(g.name))
                    counts.set(g.name, 0);
        }
        const section = { tag: 'Tags', group: 'Groups', user: 'Users', type: 'Types' }[ctx.prefix];
        const icon = { tag: 'fas fa-tag', group: 'fas fa-folder', user: 'fas fa-user', type: 'fas fa-plug' }[ctx.prefix];
        return [...counts.entries()]
            .filter(([v]) => v.toLowerCase().includes(typed) && v.toLowerCase() !== typed)
            .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
            .slice(0, 12)
            .map(([v, n]) => ({ label: v, hint: `${n} host${n === 1 ? '' : 's'}`, icon, section, kind: 'value' }));
    }
    get suggestionsTitle() {
        const first = this.visibleSuggestions[0];
        return (first === null || first === void 0 ? void 0 : first.kind) === 'value' ? `${first.section} — Tab to insert` : 'Filter & operator shortcuts';
    }
    onSearchBlur() {
        // close only if the focus really left the search box (a click on a suggestion brings it back)
        setTimeout(() => {
            var _a;
            if (document.activeElement !== ((_a = this.searchInput) === null || _a === void 0 ? void 0 : _a.nativeElement))
                this.showSuggestions = false;
        }, 150);
    }
    applySuggestion(s) {
        const ctx = this.suggestionContext;
        const q = this.searchQuery || '';
        if (s.kind === 'value' && (ctx === null || ctx === void 0 ? void 0 : ctx.kind) === 'value') {
            this.searchQuery = q.slice(0, ctx.start + ctx.prefix.length + 1) + s.label;
        }
        else {
            const start = (ctx === null || ctx === void 0 ? void 0 : ctx.kind) === 'command' ? ctx.start : Math.max(0, q.length - 1);
            const before = q.slice(0, start);
            const label = s.label === '&&' || s.label === '||' ? `${before.trim() ? ' ' : ''}${s.label} ` : s.label;
            this.searchQuery = before + label;
        }
        this.selectedSearchIndex = -1;
        // after "tag:" the list of tags shows up right away
        this.updateSuggestions();
        setTimeout(() => {
            var _a;
            const input = (_a = this.searchInput) === null || _a === void 0 ? void 0 : _a.nativeElement;
            if (!input)
                return;
            input.focus();
            input.setSelectionRange(input.value.length, input.value.length);
        }, 0);
    }
    selectSearchResult(index) {
        this.selectedSearchIndex = index;
    }
    clearSearch() {
        this.searchQuery = '';
        this.selectedSearchIndex = -1;
    }
    // ─── Sort ──────────────────────────────────────────────────────────────────
    cycleSortMode() {
        const modes = ['default', 'name', 'lastConnected'];
        const idx = modes.indexOf(this.sortMode);
        this.sortMode = modes[(idx + 1) % modes.length];
        this.saveSortMode();
    }
    loadSortMode() {
        try {
            const saved = this.manager.config.store.connectionManager.sortMode;
            if (['default', 'name', 'lastConnected'].includes(saved))
                return saved;
        }
        catch (_a) { }
        return 'lastConnected';
    }
    saveSortMode() {
        try {
            this.manager.config.store.connectionManager.sortMode = this.sortMode;
            this.manager.config.save();
        }
        catch (_a) { }
    }
    // ─── View mode ─────────────────────────────────────────────────────────────
    get compactCardWidth() {
        return homeCompactSizing.width || 180;
    }
    /**
     * Compact cards share one width, wide enough for the longest host/group name and
     * description (measured with a canvas in the search field's font). The width only grows.
     */
    updateCompactCardWidth() {
        var _a;
        const search = (_a = this.searchInput) === null || _a === void 0 ? void 0 : _a.nativeElement;
        if (!search || !search.isConnected)
            return;
        const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        const family = getComputedStyle(search).fontFamily;
        if (!homeCompactSizing.canvas)
            homeCompactSizing.canvas = document.createElement('canvas');
        const context = homeCompactSizing.canvas.getContext('2d');
        if (!context)
            return;
        const measure = (text, size, weight) => {
            const font = weight + ' ' + size + 'px ' + family;
            const value = String(text == null ? '' : text);
            const key = font + '\n' + value;
            if (!homeCompactSizing.measurements.has(key)) {
                context.font = font;
                homeCompactSizing.measurements.set(key, context.measureText(value).width);
            }
            return homeCompactSizing.measurements.get(key);
        };
        // Horizontal padding/borders (26), icon + gap, and menu clearance (30).
        const titlePadding = 26 + rootSize * 1.25 + 8 + 30;
        let required = homeCompactSizing.width;
        for (const host of this.hosts) {
            const groupDot = this.getHostGroupColor(host) ? 14 : 0;
            required = Math.max(required, measure(host.name, rootSize, 600) + titlePadding + groupDot, measure(this.getHostDescription(host), rootSize * 0.85, 400) + 26);
        }
        for (const group of this.groups) {
            required = Math.max(required, measure(group.name, rootSize, 600) + titlePadding, measure(this.hostCountInGroup(group.id) + ' hosts', rootSize * 0.85, 400) + 26);
        }
        // Keep the session high-water mark even after renaming/deleting a host.
        homeCompactSizing.width = Math.max(homeCompactSizing.width, Math.ceil(required) + (required > homeCompactSizing.width ? 2 : 0));
    }
    loadViewMode() {
        try {
            const saved = this.manager.config.store.connectionManager.viewMode;
            if (['grid', 'list', 'compact'].includes(saved))
                return saved;
        }
        catch (_a) { }
        return 'grid';
    }
    setViewMode(mode) {
        if (!['grid', 'list', 'compact'].includes(mode))
            return;
        this.viewMode = mode;
        this.manager.config.store.connectionManager.viewMode = mode;
        this.manager.config.save();
    }
    get sortLabel() {
        switch (this.sortMode) {
            case 'name': return 'Sort: Name';
            case 'lastConnected': return 'Sort: Recent first';
            default: return 'Sort: Default';
        }
    }
    get sortIcon() {
        switch (this.sortMode) {
            case 'name': return 'fas fa-sort-alpha-down';
            case 'lastConnected': return 'fas fa-clock';
            default: return 'fas fa-sort';
        }
    }
    sortHosts(hosts) {
        if (this.sortMode === 'name') {
            return [...hosts].sort((a, b) => a.name.localeCompare(b.name));
        }
        if (this.sortMode === 'lastConnected') {
            return [...hosts].sort((a, b) => { var _a, _b; return ((_a = b.lastConnected) !== null && _a !== void 0 ? _a : 0) - ((_b = a.lastConnected) !== null && _b !== void 0 ? _b : 0); });
        }
        return hosts;
    }
    // ─── Filtered + sorted data ────────────────────────────────────────────────
    get visibleGroups() {
        if (!this.searchQuery)
            return this.groups;
        return this.groups.filter(g => g.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            this.hostsInGroup(g.id).length > 0);
    }
    getHostGroup(host) {
        var _a;
        if (!host.groupId)
            return null;
        return (_a = this.groups.find(g => g.id === host.groupId)) !== null && _a !== void 0 ? _a : null;
    }
    openGroupFromSearch(host, event) {
        event.stopPropagation();
        const group = this.getHostGroup(host);
        if (group) {
            this.searchQuery = '';
            this.selectedSearchIndex = -1;
            this.selectedGroup = group;
        }
    }
    get searchResults() {
        if (!this.searchQuery)
            return [];
        const pool = this.selectedGroup
            ? this.hosts.filter(h => h.groupId === this.selectedGroup.id)
            : this.hosts;
        return pool.filter(h => this.matchesSearch(h));
    }
    get recentHosts() {
        return this.hosts
            .filter(h => h.lastConnected)
            .sort((a, b) => { var _a, _b; return ((_a = b.lastConnected) !== null && _a !== void 0 ? _a : 0) - ((_b = a.lastConnected) !== null && _b !== void 0 ? _b : 0); })
            .slice(0, 10);
    }
    get rootHosts() {
        const groupIds = new Set(this.groups.map(g => g.id));
        return this.sortHosts(this.hosts.filter(h => {
            const gid = h.groupId;
            return (gid == null || gid === 'null' || gid === '' || !groupIds.has(gid)) && this.matchesSearch(h);
        }));
    }
    get groupHosts() {
        if (!this.selectedGroup)
            return [];
        return this.sortHosts(this.hostsInGroup(this.selectedGroup.id));
    }
    hostsInGroup(groupId) {
        return this.hosts.filter(h => h.groupId === groupId && this.matchesSearch(h));
    }
    hostCountInGroup(groupId) {
        return this.hosts.filter(h => h.groupId === groupId).length;
    }
    /** Own tags of the host + tags of its group, without duplicates */
    getHostTags(host, group = this.getHostGroup(host)) {
        return mergeHostTags(host, group);
    }
    /** Values of the tag: filters in the current query (to highlight matching chips) */
    get searchedTags() {
        const q = (this.searchQuery || '').toLowerCase();
        const out = [];
        const re = /(?:^|&&|\|\||\s)\s*tag:([^\s&|]+)/g;
        let m;
        while ((m = re.exec(q)))
            out.push(m[1]);
        return out;
    }
    /** Chips shown on cards and list rows: own tags first, then the ones from the group */
    getHostTagChips(host) {
        const group = this.getHostGroup(host);
        const own = normalizeTags(host.tags);
        const ownKeys = new Set(own.map(t => t.toLowerCase()));
        const fromGroup = normalizeTags(group === null || group === void 0 ? void 0 : group.tags).filter(t => !ownKeys.has(t.toLowerCase()));
        const searched = this.searchedTags;
        const chip = (tag, isGroup) => {
            var _a;
            return ({
                tag,
                fromGroup: isGroup,
                group: (_a = group === null || group === void 0 ? void 0 : group.name) !== null && _a !== void 0 ? _a : '',
                match: searched.some(s => tag.toLowerCase().includes(s)),
            });
        };
        return [...own.map(t => chip(t, false)), ...fromGroup.map(t => chip(t, true))];
    }
    getGroupTags(group) {
        return normalizeTags(group.tags);
    }
    matchesSearch(host) {
        if (!this.searchQuery)
            return true;
        return hostMatchesQuery(host, this.groups.find(g => g.id === host.groupId), this.searchQuery);
    }
    // ─── Connection status ─────────────────────────────────────────────────────
    checkAllStatuses() {
        return __awaiter(this, void 0, void 0, function* () {
            if (this.isCheckingStatus)
                return;
            this.isCheckingStatus = true;
            const hostsToCheck = this.hosts.filter(h => h.host && h.type !== 'serial');
            const initial = {};
            for (const h of hostsToCheck)
                initial[h.id] = 'checking';
            this.hostStatuses = Object.assign(Object.assign({}, this.hostStatuses), initial);
            yield Promise.all(hostsToCheck.map((host) => __awaiter(this, void 0, void 0, function* () {
                const status = yield this.manager.checkHostStatus(host);
                this.zone.run(() => {
                    this.hostStatuses = Object.assign(Object.assign({}, this.hostStatuses), { [host.id]: status });
                });
            })));
            this.zone.run(() => { this.isCheckingStatus = false; });
        });
    }
    getHostStatus(host) {
        var _a;
        return (_a = this.hostStatuses[host.id]) !== null && _a !== void 0 ? _a : 'unknown';
    }
    // ─── Drag & drop ───────────────────────────────────────────────────────────
    onDragStart(host, event) {
        var _a;
        this.draggedHost = host;
        (_a = event.dataTransfer) === null || _a === void 0 ? void 0 : _a.setData('text/plain', host.id);
    }
    onDragEnd(event) {
        var _a;
        const host = this.draggedHost;
        this.draggedHost = null;
        this.dragOverHostId = null;
        this.dragOverGroupId = null;
        if (!host || !event)
            return;
        const target = document.elementFromPoint(event.clientX, event.clientY);
        if (!target)
            return;
        const tabHeader = target.closest('tab-header');
        if (!tabHeader)
            return;
        const nameEl = tabHeader.querySelector('.cdk-drag.name');
        if (!nameEl)
            return;
        const tabTitle = (_a = nameEl.textContent) === null || _a === void 0 ? void 0 : _a.trim();
        const instance = MultiExecTabComponent.instances.find(i => i.title === tabTitle);
        if (!instance)
            return;
        this.zone.run(() => instance.addHost(host));
    }
    onDragOverHost(event, hostId) {
        if (!this.draggedHost)
            return;
        event.preventDefault();
        this.dragOverHostId = hostId;
        this.dragOverGroupId = null;
    }
    onDropOnHost(targetHost) {
        if (!this.draggedHost || this.draggedHost.id === targetHost.id) {
            this.onDragEnd();
            return;
        }
        if (this.draggedHost.groupId === targetHost.groupId) {
            // Same group: reorder
            this.manager.reorderHost(this.draggedHost.id, targetHost.id);
        }
        else {
            // Different group: move to target's group
            this.manager.updateHost(this.draggedHost.id, { groupId: targetHost.groupId });
        }
        this.onDragEnd();
        this.refresh();
    }
    onDragOverGroup(event, groupId) {
        var _a;
        if (!this.draggedHost && !this.draggedGroup)
            return;
        if (((_a = this.draggedGroup) === null || _a === void 0 ? void 0 : _a.id) === groupId)
            return;
        event.preventDefault();
        this.dragOverGroupId = groupId;
        this.dragOverHostId = null;
    }
    onDropOnGroup(group) {
        if (this.draggedGroup) {
            this.manager.reorderGroup(this.draggedGroup.id, group.id);
            this.onGroupDragEnd();
            this.refresh();
            return;
        }
        if (!this.draggedHost)
            return;
        this.manager.updateHost(this.draggedHost.id, { groupId: group.id });
        this.onDragEnd();
        this.refresh();
    }
    onGroupDragStart(group, event) {
        this.draggedHost = null;
        this.draggedGroup = group;
        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = 'move';
            // Not text/plain: a MultiExec tab reads that as a host id
            event.dataTransfer.setData('application/x-cm-group', group.id);
        }
    }
    onGroupDragEnd() {
        this.draggedGroup = null;
        this.dragOverGroupId = null;
    }
    /** Is there a visible group above (-1) / below (1) to swap places with */
    canMoveGroup(group, direction) {
        return neighbourId(this.visibleGroups, group.id, direction) !== null;
    }
    /** Move up / Move down from the group menu */
    moveGroup(group, direction, event) {
        event === null || event === void 0 ? void 0 : event.stopPropagation();
        const targetId = neighbourId(this.visibleGroups, group.id, direction);
        if (!targetId)
            return;
        this.manager.reorderGroup(group.id, targetId);
        this.refresh();
    }
    onDragLeave() {
        this.dragOverHostId = null;
        this.dragOverGroupId = null;
    }
    // ─── Move to (меню "⋮") ─────────────────────────────────────────────────────
    toggleSubmenu(key, event) {
        event === null || event === void 0 ? void 0 : event.stopPropagation();
        this.submenuKey = this.submenuKey === key ? null : key;
    }
    get groupsByName() {
        return [...this.groups].sort((a, b) => a.name.localeCompare(b.name));
    }
    /** Hosts a "⋮" action applies to: the whole selection if the host is part of it, else just the host */
    getMoveScope(host) {
        return this.selectedHostIds.has(host.id) && this.selectedHostIds.size > 1 ? this.selectedHosts : [host];
    }
    isMoveTargetCurrent(host, groupId) {
        return this.getMoveScope(host).every(h => (h.groupId || null) === groupId);
    }
    canMoveToNoGroup(host) {
        const groupIds = new Set(this.groups.map(g => g.id));
        return this.getMoveScope(host).some(h => !!h.groupId && groupIds.has(h.groupId));
    }
    // ─── Цвет группы ───────────────────────────────────────────────────────────
    get groupPalette() {
        return CM_GROUP_PALETTE;
    }
    getGroupColor(group) {
        return group ? cmGroupColor(group.color) : null;
    }
    getHostGroupColor(host) {
        return this.getGroupColor(this.getHostGroup(host));
    }
    setGroupColor(group, key, event) {
        event === null || event === void 0 ? void 0 : event.stopPropagation();
        this.manager.updateGroup(group.id, { color: key });
        this.refresh();
    }
    moveToGroup(host, groupId, event) {
        event === null || event === void 0 ? void 0 : event.stopPropagation();
        // тот же перенос, что при drag & drop на группу
        for (const h of this.getMoveScope(host)) {
            if ((h.groupId || null) !== groupId)
                this.manager.updateHost(h.id, { groupId });
        }
        this.submenuKey = null;
        this.deselectAll();
        this.refresh();
    }
    // ─── Host actions ──────────────────────────────────────────────────────────
    connect(host) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.manager.connect(host);
        });
    }
    connectAllInGroup(group, event) {
        return __awaiter(this, void 0, void 0, function* () {
            event.stopPropagation();
            const hosts = this.hosts.filter(h => h.groupId === group.id);
            for (const host of hosts)
                yield this.manager.connect(host);
        });
    }
    connectAllInGroupSplit(group, event) {
        return __awaiter(this, void 0, void 0, function* () {
            event.stopPropagation();
            const hosts = this.hosts.filter(h => h.groupId === group.id);
            yield this.manager.connectAllSplit(hosts);
        });
    }
    connectGroupHosts() {
        return __awaiter(this, void 0, void 0, function* () {
            for (const host of this.currentViewHosts)
                yield this.manager.connect(host);
        });
    }
    connectGroupHostsSplit() {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.manager.connectAllSplit(this.currentViewHosts);
        });
    }
    // ─── Selection mode ────────────────────────────────────────────────────────
    toggleSelectionMode() {
        if (this.selectedHostIds.size) {
            this.deselectAll();
            return;
        }
        this.selectionMode = !this.selectionMode;
    }
    toggleHostSelection(host, event) {
        event === null || event === void 0 ? void 0 : event.stopPropagation();
        if (event === null || event === void 0 ? void 0 : event.shiftKey) {
            this.selectRangeTo(host.id, event.ctrlKey || event.metaKey);
        }
        else {
            this.toggleHost(host.id);
            this.lastSelectedHostId = host.id;
        }
        this.activeHostId = host.id;
        this.syncSelectionMode();
        // галочка всегда отражает общий набор выбранных, а не своё нативное состояние
        const input = event === null || event === void 0 ? void 0 : event.target;
        if (input && input.type === 'checkbox')
            input.checked = this.isHostSelected(host);
    }
    isBlankAreaTarget(target) {
        return !!target && typeof target.closest === 'function' && !target.closest('.card, .list-item, button, input, textarea, select, a, label, .header-section, .card-options, .dropdown-menu, .search-suggestions, .multiexec-bar, .selection-count, .modal');
    }
    onBlankAreaMouseDown(event) {
        this.blankAreaMouseDown = event.button === 0 && this.isBlankAreaTarget(event.target);
    }
    /** Click on empty space clears the selection (same as the Cancel button) */
    onBlankAreaClick(event) {
        var _a;
        const startedOnBlank = this.blankAreaMouseDown;
        this.blankAreaMouseDown = false;
        if (!startedOnBlank || !this.isBlankAreaTarget(event.target))
            return;
        if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey)
            return;
        if (!((_a = window.getSelection()) === null || _a === void 0 ? void 0 : _a.isCollapsed) && window.getSelection().toString())
            return;
        if (!this.selectionMode && !this.selectedHostIds.size)
            return;
        // та же логика, что у кнопки Cancel
        this.toggleSelectionMode();
    }
    onHostClick(host, event) {
        if (event.defaultPrevented)
            return;
        if (event.shiftKey) {
            event.preventDefault();
            this.selectRangeTo(host.id, event.ctrlKey || event.metaKey);
        }
        else if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            this.toggleHost(host.id);
            this.lastSelectedHostId = host.id;
        }
        else {
            this.selectOnly(host.id);
        }
        this.activeHostId = host.id;
        this.syncSelectionMode();
    }
    onSearchResultClick(host, index, event) {
        this.selectedSearchIndex = index;
        this.onHostClick(host, event);
    }
    onHostDoubleClick(host, event) {
        event === null || event === void 0 ? void 0 : event.preventDefault();
        this.connect(host);
    }
    /** Right click on a group opens the same menu as its ⋮ button */
    onGroupContextMenu(menu, event) {
        event.preventDefault();
        event.stopPropagation();
        this.hideContextMenu();
        if (this.openGroupMenu && this.openGroupMenu !== menu)
            this.openGroupMenu.close();
        menu.open();
        this.openGroupMenu = menu;
    }
    onHostContextMenu(host, event) {
        var _a;
        event.preventDefault();
        event.stopPropagation();
        (_a = this.openGroupMenu) === null || _a === void 0 ? void 0 : _a.close();
        if (!this.selectedHostIds.has(host.id)) {
            this.selectOnly(host.id);
        }
        else {
            this.activeHostId = host.id;
            this.lastSelectedHostId = host.id;
        }
        this.syncSelectionMode();
        this.showContextMenu(event.clientX, event.clientY, host);
    }
    toggleHost(hostId) {
        this.selection.toggle(hostId);
    }
    selectOnly(hostId) {
        this.selection.selectOnly(hostId);
    }
    /** Shift+Click: select from the anchor (last clicked host) to this host in the current view */
    selectRangeTo(hostId, additive = false) {
        const hosts = this.currentViewHosts;
        const anchorId = this.lastSelectedHostId && hosts.some(h => h.id === this.lastSelectedHostId)
            ? this.lastSelectedHostId
            : this.activeHostId;
        const anchorIndex = hosts.findIndex(h => h.id === anchorId);
        const targetIndex = hosts.findIndex(h => h.id === hostId);
        if (anchorIndex === -1 || targetIndex === -1) {
            this.selectOnly(hostId);
            return;
        }
        if (!additive)
            this.selectedHostIds.clear();
        const [start, end] = anchorIndex < targetIndex ? [anchorIndex, targetIndex] : [targetIndex, anchorIndex];
        this.selection.select(hosts.slice(start, end + 1).map(h => h.id), true);
        this.lastSelectedHostId = anchorId;
    }
    isHostSelected(host) {
        return this.selectedHostIds.has(host.id);
    }
    isHostActive(host) {
        return this.activeHostId === host.id;
    }
    get currentViewHosts() {
        if (this.searchQuery)
            return this.searchResults;
        return this.selectedGroup ? this.groupHosts : this.rootHosts;
    }
    selectAll() {
        this.selection.select(this.currentViewHosts.map(h => h.id), true);
        if (this.currentViewHosts.length) {
            this.activeHostId = this.currentViewHosts[0].id;
            this.lastSelectedHostId = this.currentViewHosts[0].id;
        }
        this.syncSelectionMode();
    }
    deselectAll() {
        this.selection.clear();
        this.syncSelectionMode();
        this.hideContextMenu();
    }
    get selectedHosts() {
        return this.hosts.filter(h => this.selectedHostIds.has(h.id));
    }
    get selectedHostIdsArray() {
        return [...this.selectedHostIds];
    }
    syncSelectionMode() {
        this.selectionMode = this.selectedHostIds.size > 0;
    }
    reconcileSelection() {
        const existingIds = new Set(this.hosts.map(h => h.id));
        this.selection.prune(existingIds);
        this.syncSelectionMode();
    }
    getSelectionScope(fallbackHost = null) {
        if (this.selectedHostIds.size > 1)
            return this.selectedHosts;
        if (fallbackHost)
            return [fallbackHost];
        return this.selectedHosts;
    }
    connectSelected(clearAfter = true) {
        return __awaiter(this, void 0, void 0, function* () {
            for (const host of this.selectedHosts)
                yield this.manager.connect(host);
            if (clearAfter)
                this.deselectAll();
        });
    }
    splitSelected() {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.manager.connectAllSplit(this.selectedHosts);
            this.deselectAll();
        });
    }
    openMultiExecView(hosts) {
        if (hosts.length === 0)
            return;
        this.deselectAll();
        this.multiExecMode = false;
        this.multiExecTargetIds.clear();
        this.app.openNewTab({ type: MultiExecTabComponent, inputs: { hosts } });
    }
    // ─── MultiExec ─────────────────────────────────────────────────────────────
    get connectedHosts() {
        const ids = this.manager.connectedTabs;
        return this.hosts.filter(h => ids.has(h.id));
    }
    get multiExecTargetHosts() {
        return this.connectedHosts.filter(h => this.multiExecTargetIds.has(h.id));
    }
    toggleMultiExecMode() {
        this.multiExecMode = !this.multiExecMode;
        if (this.multiExecMode) {
            this.connectedHosts.forEach(h => this.multiExecTargetIds.add(h.id));
            setTimeout(() => { var _a, _b; return (_b = (_a = this.multiExecInput) === null || _a === void 0 ? void 0 : _a.nativeElement) === null || _b === void 0 ? void 0 : _b.focus(); }, 80);
        }
        else {
            this.multiExecTargetIds.clear();
            this.multiExecCommand = '';
        }
    }
    isMultiExecTarget(host) {
        return this.multiExecTargetIds.has(host.id);
    }
    toggleMultiExecTarget(host, event) {
        event.stopPropagation();
        if (this.multiExecTargetIds.has(host.id)) {
            this.multiExecTargetIds.delete(host.id);
        }
        else {
            this.multiExecTargetIds.add(host.id);
        }
    }
    selectAllConnected() {
        this.connectedHosts.forEach(h => this.multiExecTargetIds.add(h.id));
    }
    deselectAllConnected() {
        this.multiExecTargetIds.clear();
    }
    sendMultiExec() {
        if (!this.multiExecCommand.trim() || this.multiExecTargetIds.size === 0)
            return;
        this.manager.sendMultiExec(this.multiExecCommand, [...this.multiExecTargetIds]);
        this.multiExecCommand = '';
        setTimeout(() => { var _a, _b; return (_b = (_a = this.multiExecInput) === null || _a === void 0 ? void 0 : _a.nativeElement) === null || _b === void 0 ? void 0 : _b.focus(); }, 30);
    }
    onMultiExecKeyDown(event) {
        var _a, _b;
        if (event.ctrlKey || event.altKey || event.metaKey) {
            (_b = (_a = this.multiExecInput) === null || _a === void 0 ? void 0 : _a.nativeElement) === null || _b === void 0 ? void 0 : _b.blur();
            return;
        }
        if (event.key === 'Enter') {
            event.preventDefault();
            this.sendMultiExec();
        }
    }
    addHost(groupId) {
        return __awaiter(this, void 0, void 0, function* () {
            const modal = this.ngbModal.open(HostEditorComponent, { size: 'lg' });
            modal.componentInstance.host = { type: 'ssh', port: 22, username: 'root', groupId: groupId !== null && groupId !== void 0 ? groupId : null };
            try {
                yield modal.result;
                this.refresh();
            }
            catch ( /* dismissed */_a) { /* dismissed */ }
        });
    }
    editHost(host, event) {
        return __awaiter(this, void 0, void 0, function* () {
            event.stopPropagation();
            const modal = this.ngbModal.open(HostEditorComponent, { size: 'lg' });
            modal.componentInstance.host = Object.assign({}, host);
            modal.componentInstance.editMode = true;
            try {
                yield modal.result;
                this.refresh();
            }
            catch ( /* dismissed */_a) { /* dismissed */ }
        });
    }
    duplicateHost(host, event) {
        event === null || event === void 0 ? void 0 : event.stopPropagation();
        this.manager.duplicateHost(host.id);
        this.refresh();
    }
    deleteHost(host, event) {
        return __awaiter(this, void 0, void 0, function* () {
            event === null || event === void 0 ? void 0 : event.stopPropagation();
            event === null || event === void 0 ? void 0 : event.preventDefault();
            this.prepareForHostDelete();
            // let the menu close before the blocking confirm() dialog
            yield new Promise(resolve => setTimeout(resolve, 0));
            if (!confirm(`Delete "${host.name}"?`)) {
                this.restorePanelFocus();
                return;
            }
            yield this.manager.deleteHost(host.id);
            this.selectedHostIds.delete(host.id);
            this.prepareForHostDelete();
            this.refresh();
            this.restorePanelFocus();
        });
    }
    duplicateSelected(hosts = this.selectedHosts) {
        for (const host of hosts)
            this.manager.duplicateHost(host.id);
        this.hideContextMenu();
        this.refresh();
    }
    deleteSelected(hosts = this.selectedHosts) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!hosts.length)
                return;
            const label = hosts.length === 1 ? `"${hosts[0].name}"` : `${hosts.length} selected hosts`;
            this.prepareForHostDelete();
            yield new Promise(resolve => setTimeout(resolve, 0));
            if (!confirm(`Delete ${label}?`)) {
                this.restorePanelFocus();
                return;
            }
            for (const host of hosts) {
                yield this.manager.deleteHost(host.id);
                this.selectedHostIds.delete(host.id);
            }
            this.prepareForHostDelete();
            this.refresh();
            this.restorePanelFocus();
        });
    }
    moveSelectedToGroup(hosts = this.selectedHosts) {
        var _a;
        if (!hosts.length)
            return;
        const groupNames = this.groups.map(g => g.name).join(', ');
        const target = prompt(`Move to group name (empty for root):\n${groupNames}`);
        if (target === null)
            return;
        const group = this.groups.find(g => g.name.toLowerCase() === target.trim().toLowerCase());
        const groupId = target.trim() ? (_a = group === null || group === void 0 ? void 0 : group.id) !== null && _a !== void 0 ? _a : null : null;
        if (target.trim() && !groupId) {
            alert(`Group "${target}" was not found.`);
            return;
        }
        for (const host of hosts)
            this.manager.updateHost(host.id, { groupId });
        this.hideContextMenu();
        this.refresh();
    }
    editTagsForSelected(hosts = this.selectedHosts) {
        if (!hosts.length)
            return;
        const value = prompt(`Set tags for ${hosts.length} host${hosts.length === 1 ? '' : 's'} (comma separated):`, hosts.length === 1 ? ((hosts[0].tags || []).join(', ')) : '');
        if (value === null)
            return;
        const tags = value.split(',').map(t => t.trim()).filter(Boolean);
        for (const host of hosts)
            this.manager.updateHost(host.id, { tags });
        this.hideContextMenu();
        this.refresh();
    }
    /** One host — regular Edit; several — bulk edit of username/credentials of the SSH hosts */
    bulkEditSelected(hosts = this.selectedHosts) {
        return __awaiter(this, void 0, void 0, function* () {
            if (hosts.length === 1) {
                yield this.editHost(hosts[0], { stopPropagation() { } });
                this.hideContextMenu();
                return;
            }
            if (!hosts.length)
                return;
            const sshHosts = hosts.filter(h => h.type === 'ssh');
            const baseHost = sshHosts[0];
            if (!baseHost) {
                alert('Credentials can only be edited for SSH hosts.');
                return;
            }
            const firstUsername = baseHost.username || '';
            const sameUsername = sshHosts.every(h => (h.username || '') === firstUsername);
            const modal = this.ngbModal.open(HostEditorComponent, { size: 'lg' });
            modal.componentInstance.host = Object.assign(Object.assign({}, baseHost), { username: sameUsername ? firstUsername : '' });
            modal.componentInstance.editMode = true;
            modal.componentInstance.bulkHosts = sshHosts.map(h => (Object.assign({}, h)));
            modal.componentInstance.bulkUsernameMixed = !sameUsername;
            this.hideContextMenu();
            try {
                yield modal.result;
                this.refresh();
            }
            catch ( /* dismissed */_a) { /* dismissed */ }
        });
    }
    exportSelected(hosts = this.selectedHosts) {
        if (!hosts.length)
            return;
        const groupIds = new Set(hosts.map(h => h.groupId).filter(Boolean));
        const json = JSON.stringify({
            version: 1,
            exportedAt: new Date().toISOString(),
            groups: this.groups.filter(g => groupIds.has(g.id)),
            hosts,
        }, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `connections-selected-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        this.hideContextMenu();
    }
    buildSshCommand(host) {
        return buildSshCommand(host, this.hosts);
    }
    /** "Copy SSH command" is offered for one SSH host only: Telnet / Serial have no ssh command */
    canCopySshCommand(host) {
        return host.type === 'ssh' && this.getMoveScope(host).length === 1;
    }
    copySshCommands(hosts = this.selectedHosts) {
        if (hosts.length !== 1 || hosts[0].type !== 'ssh')
            return;
        const commands = hosts.map(h => this.buildSshCommand(h));
        const rejected = hosts.filter((h, i) => commands[i] === null);
        if (rejected.length) {
            this.hideContextMenu();
            alert(`SSH command was not copied: host address, username or jump host contains a line break, a quote, one of & | < > ^ (or a comma in a jump host) or starts with "-".\n\nCheck these hosts:\n${rejected.map(h => h.name).join('\n')}`);
            return;
        }
        const text = commands.join('\n');
        if (!text)
            return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text);
        }
        else {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            textarea.remove();
        }
        this.hideContextMenu();
    }
    showContextMenu(x, y, host) {
        var _a;
        const hosts = this.getSelectionScope(host);
        const isBulk = hosts.length > 1;
        this.hideContextMenu();
        const menu = document.createElement('div');
        menu.className = 'host-context-menu dropdown-menu show';
        menu.style.left = `${x}px`;
        menu.style.top = `${y}px`;
        const item = (label, icon, handler, danger = false) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `dropdown-item${danger ? ' text-danger' : ''}`;
            button.innerHTML = `<i class="${icon} me-2"></i>${label}`;
            button.addEventListener('click', event => {
                event.preventDefault();
                event.stopPropagation();
                handler();
            });
            menu.appendChild(button);
        };
        const divider = () => {
            const div = document.createElement('div');
            div.className = 'dropdown-divider';
            menu.appendChild(div);
        };
        item('Connect', 'fas fa-play', () => this.connectHosts(hosts));
        item('Open tabs', 'fas fa-columns', () => this.connectHosts(hosts));
        divider();
        item('Export', 'fas fa-file-export', () => this.exportSelected(hosts));
        if (!isBulk && ((_a = hosts[0]) === null || _a === void 0 ? void 0 : _a.type) === 'ssh')
            item('Copy SSH command', 'fas fa-terminal', () => this.copySshCommands(hosts));
        item(isBulk ? 'Bulk edit' : 'Edit', 'fas fa-pencil-alt', () => this.bulkEditSelected(hosts));
        item('Duplicate', 'fas fa-copy', () => this.duplicateSelected(hosts));
        divider();
        item('Delete', 'fas fa-trash', () => this.deleteSelected(hosts), true);
        document.body.appendChild(menu);
        // keep the menu inside the window
        const rect = menu.getBoundingClientRect();
        menu.style.left = `${Math.max(4, Math.min(x, window.innerWidth - rect.width - 4))}px`;
        menu.style.top = `${Math.max(4, Math.min(y, window.innerHeight - rect.height - 4))}px`;
        this.contextMenuEl = menu;
    }
    hideContextMenu() {
        if (this.contextMenuEl) {
            this.contextMenuEl.remove();
            this.contextMenuEl = null;
        }
    }
    prepareForHostDelete() {
        var _a, _b;
        this.hideContextMenu();
        this.draggedHost = null;
        this.draggedGroup = null;
        this.dragOverHostId = null;
        this.dragOverGroupId = null;
        (_b = (_a = document.activeElement) === null || _a === void 0 ? void 0 : _a.blur) === null || _b === void 0 ? void 0 : _b.call(_a);
    }
    restorePanelFocus() {
        setTimeout(() => {
            var _a, _b;
            if (this.app.activeTab !== this || document.querySelector('.modal.show'))
                return;
            (_b = (_a = this.searchInput) === null || _a === void 0 ? void 0 : _a.nativeElement) === null || _b === void 0 ? void 0 : _b.focus();
        }, 0);
    }
    connectHosts(hosts) {
        return __awaiter(this, void 0, void 0, function* () {
            for (const h of hosts)
                yield this.manager.connect(h);
            this.hideContextMenu();
        });
    }
    // ─── Group actions ─────────────────────────────────────────────────────────
    addGroup() {
        return __awaiter(this, void 0, void 0, function* () {
            const modal = this.ngbModal.open(GroupEditorComponent);
            try {
                yield modal.result;
                this.refresh();
            }
            catch ( /* dismissed */_a) { /* dismissed */ }
        });
    }
    editGroup(group, event) {
        return __awaiter(this, void 0, void 0, function* () {
            event.stopPropagation();
            const modal = this.ngbModal.open(GroupEditorComponent);
            modal.componentInstance.group = Object.assign({}, group);
            modal.componentInstance.editMode = true;
            try {
                yield modal.result;
                this.refresh();
            }
            catch ( /* dismissed */_a) { /* dismissed */ }
        });
    }
    /**
     * Deletes the group. Its hosts stay (moved out of the group) unless "Also delete its hosts" is
     * ticked — then a second confirmation lists them and the hosts that use them as a jump host.
     */
    deleteGroup(group, event) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            event.stopPropagation();
            this.prepareForHostDelete();
            // let the menu close before the dialog
            yield new Promise(resolve => setTimeout(resolve, 0));
            const allHosts = this.manager.getHosts();
            const groupHosts = allHosts.filter(h => h.groupId === group.id);
            const count = groupHosts.length;
            const hostsLabel = (n) => `${n} host${n !== 1 ? 's' : ''}`;
            // checkboxLabel / checkboxChecked go straight to Electron's message box (not in Tabby's typings)
            const first = yield this.platform.showMessageBox(Object.assign({ type: 'warning', message: `Delete group "${group.name}"?`, detail: count
                    ? `Its ${hostsLabel(count)} stay and move out of the group, unless you tick the box below.`
                    : 'The group is empty.', buttons: ['Delete', 'Cancel'], defaultId: 0, cancelId: 1 }, count ? { checkboxLabel: `Also delete its ${hostsLabel(count)}`, checkboxChecked: false } : {}));
            if (first.response !== 0) {
                this.restorePanelFocus();
                return;
            }
            if (count && first.checkboxChecked === true) {
                const shown = 10;
                const names = groupHosts.slice(0, shown).map(h => `• ${h.name}`).join('\n') +
                    (count > shown ? `\n… and ${count - shown} more` : '');
                const brokenChains = hostsLosingJumpHost(allHosts, new Set(groupHosts.map(h => h.id)));
                let detail = `${names}\n\nTheir saved passwords are removed from the Vault. This cannot be undone.`;
                if (brokenChains.length) {
                    const users = brokenChains.slice(0, 5).map(h => h.name).join(', ') + (brokenChains.length > 5 ? ', …' : '');
                    detail += brokenChains.length === 1
                        ? `\n\n${users} (outside the group) uses one of them as a jump host and will not connect until you pick another jump host.`
                        : `\n\n${hostsLabel(brokenChains.length)} outside the group use them as a jump host (${users}) and will not connect until you pick another jump host.`;
                }
                const second = yield this.platform.showMessageBox({
                    type: 'warning',
                    message: `Delete ${hostsLabel(count)} of group "${group.name}"?`,
                    detail,
                    buttons: [`Delete ${hostsLabel(count)}`, 'Cancel'],
                    defaultId: 1,
                    cancelId: 1,
                });
                if (second.response !== 0) {
                    this.restorePanelFocus();
                    return;
                }
                for (const host of groupHosts) {
                    yield this.manager.deleteHost(host.id);
                    this.selectedHostIds.delete(host.id);
                }
            }
            this.manager.deleteGroup(group.id);
            if (((_a = this.selectedGroup) === null || _a === void 0 ? void 0 : _a.id) === group.id) {
                this.selectedGroup = null;
            }
            this.prepareForHostDelete();
            this.refresh();
            this.restorePanelFocus();
        });
    }
    // ─── Import / Export ───────────────────────────────────────────────────────
    exportConnections() {
        const json = this.manager.exportData();
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `connections-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
    triggerImport() {
        var _a;
        (_a = document.getElementById('cm-import-file')) === null || _a === void 0 ? void 0 : _a.click();
    }
    importConnections(event) {
        var _a;
        const input = event.target;
        const file = (_a = input.files) === null || _a === void 0 ? void 0 : _a[0];
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const result = this.manager.importData(reader.result);
                this.refresh();
                const skipped = result.hostsSkipped + result.groupsSkipped;
                alert(`Imported: ${result.groupsAdded} groups, ${result.hostsAdded} hosts` +
                    (skipped ? `\nAlready there, skipped: ${result.groupsSkipped} groups, ${result.hostsSkipped} hosts` : ''));
            }
            catch (_a) {
                alert('Import failed: invalid file format');
            }
        };
        reader.readAsText(file);
        input.value = '';
    }
    // ─── Helpers ───────────────────────────────────────────────────────────────
    getHostIcon(host) {
        switch (host.type) {
            case 'ssh': return 'fas fa-terminal';
            case 'telnet': return 'fas fa-network-wired';
            case 'serial': return 'fas fa-plug';
            default: return 'fas fa-server';
        }
    }
    getHostIconColor(host) {
        return this.getHostIconBg(host);
    }
    /** Theme palette colors, so icons follow the active Tabby color scheme */
    getHostIconBg(host) {
        switch (host.type) {
            case 'ssh': return 'var(--bs-cyan)';
            case 'telnet': return 'color-mix(in srgb, var(--bs-yellow) 55%, var(--bs-body-color))';
            case 'serial': return 'var(--bs-purple)';
            default: return 'var(--bs-blue)';
        }
    }
    getHostDescription(host) {
        const parts = [host.type];
        if (host.host)
            parts.push(host.host);
        if (host.username)
            parts.push(host.username);
        return parts.join(', ');
    }
};
ConnectionPanelComponent.ctorParameters = () => [
    { type: core_.Injector },
    { type: ConnectionManagerService },
    { type: ng_bootstrap_.NgbModal },
    { type: core_.NgZone },
    { type: external_tabby_core_.AppService }
];
ConnectionPanelComponent.propDecorators = {
    searchInput: [{ type: core_.ViewChild, args: ['searchInput',] }],
    multiExecInput: [{ type: core_.ViewChild, args: ['multiExecInput',] }],
    onKeyDown: [{ type: core_.HostListener, args: ['document:keydown', ['$event'],] }],
    onMouseUp: [{ type: core_.HostListener, args: ['mouseup', ['$event'],] }],
    onDocumentClick: [{ type: core_.HostListener, args: ['document:click', ['$event'],] }]
};
ConnectionPanelComponent = __decorate([
    (0,core_.Component)({
        selector: 'connection-panel',
        template: (connectionPanel_component_namespaceFn()),
        styles: [(components_connectionPanel_component_namespaceFn())]
    }),
    __metadata("design:paramtypes", [core_.Injector,
        ConnectionManagerService,
        ng_bootstrap_.NgbModal,
        core_.NgZone,
        external_tabby_core_.AppService])
], ConnectionPanelComponent);


;// ./src/config.ts



/** @hidden */
let ConnectionManagerConfigProvider = class ConnectionManagerConfigProvider extends external_tabby_core_.ConfigProvider {
    constructor() {
        super(...arguments);
        this.defaults = {
            connectionManager: {
                groups: [],
                hosts: [],
                sortMode: 'lastConnected',
                viewMode: 'grid',
            },
            hotkeys: {
                'connection-manager-open': [],
            },
        };
    }
};
ConnectionManagerConfigProvider = __decorate([
    (0,core_.Injectable)()
], ConnectionManagerConfigProvider);


;// ./src/toolbar.ts




let ConnectionManagerToolbarButtonProvider = class ConnectionManagerToolbarButtonProvider extends external_tabby_core_.ToolbarButtonProvider {
    constructor(app) {
        super();
        this.app = app;
    }
    provide() {
        return [{
                // SVG icon inline
                icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
                <rect x="2" y="3" width="20" height="18" rx="2" ry="2"
                      fill="none" stroke="currentColor" stroke-width="1.5"/>
            </svg>`,
                title: 'Tabby Home',
                weight: -1,
                click: () => this.openOrFocus(),
            }];
    }
    openOrFocus() {
        // If the Home tab is already open, focus it
        const existing = this.app.tabs.find(t => t instanceof ConnectionPanelComponent);
        if (existing) {
            this.app.selectTab(existing);
            return;
        }
        this.app.openNewTabRaw({
            type: ConnectionPanelComponent,
            inputs: {},
        });
    }
};
ConnectionManagerToolbarButtonProvider.ctorParameters = () => [
    { type: external_tabby_core_.AppService }
];
ConnectionManagerToolbarButtonProvider = __decorate([
    (0,core_.Injectable)(),
    __metadata("design:paramtypes", [external_tabby_core_.AppService])
], ConnectionManagerToolbarButtonProvider);


;// ./src/hotkey.ts



let ConnectionManagerHotkeyProvider = class ConnectionManagerHotkeyProvider extends external_tabby_core_.HotkeyProvider {
    provide() {
        return __awaiter(this, void 0, void 0, function* () {
            return [
                {
                    id: 'connection-manager-open',
                    name: 'Tabby Home: Open',
                },
            ];
        });
    }
};
ConnectionManagerHotkeyProvider = __decorate([
    (0,core_.Injectable)()
], ConnectionManagerHotkeyProvider);


;// ./src/index.ts














// Split-token без единой восстановимой вкладки (остаток Home-вкладки из прошлых сессий)
function isEmptySplitToken(token) {
    if (!token) {
        return true;
    }
    if (token.type !== 'app:split-tab') {
        return false;
    }
    return !Array.isArray(token.children) || token.children.every(isEmptySplitToken);
}
// Удаляет "битые" пустые split-вкладки из recovery до того, как Tabby их восстановит
function dropEmptyRecoveredTabs() {
    try {
        const raw = window.localStorage.tabsRecovery;
        if (!raw) {
            return;
        }
        const tokens = JSON.parse(raw);
        if (!Array.isArray(tokens)) {
            return;
        }
        const cleaned = tokens.filter(t => !isEmptySplitToken(t));
        if (cleaned.length !== tokens.length) {
            window.localStorage.tabsRecovery = JSON.stringify(cleaned);
        }
    }
    catch (_a) { }
}
const SECRET_OPTION_KEYS = ['password', 'passphrase'];
/** Calls fn for every plugin-made profile inside a tab recovery token (split tabs included) */
function forEachPluginProfile(node, fn, depth = 0) {
    if (!node || typeof node !== 'object' || depth > 32) {
        return;
    }
    if (Array.isArray(node)) {
        node.forEach(n => forEachPluginProfile(n, fn, depth + 1));
        return;
    }
    const profile = node.profile;
    if (typeof (profile === null || profile === void 0 ? void 0 : profile.id) === 'string' && profile.id.startsWith('connection-manager:') && profile.options && typeof profile.options === 'object') {
        fn(profile);
    }
    for (const key of Object.keys(node)) {
        if (key !== 'profile') {
            forEachPluginProfile(node[key], fn, depth + 1);
        }
    }
}
/**
 * Older versions put the Vault password / key passphrase into the profile of the tabs they
 * opened, and Tabby saves those profiles for "restore tabs" in plain localStorage. Collect them
 * (only from tabs opened by this plugin); they are moved to Tabby's SSH password storage in the
 * Vault first and removed afterwards (scrubSecrets), so restored tabs still log in without asking.
 */
function collectSecretsFromRecoveredTabs() {
    const found = [];
    try {
        const raw = window.localStorage.tabsRecovery;
        if (!raw) {
            return found;
        }
        forEachPluginProfile(JSON.parse(raw), profile => {
            const options = profile.options;
            if (options.password == null && options.passphrase == null) {
                return;
            }
            found.push({
                options: { host: options.host, port: options.port, user: options.user },
                password: typeof options.password === 'string' ? options.password : undefined,
                privateKey: Array.isArray(options.privateKeys) ? options.privateKeys[0] : undefined,
                passphrase: typeof options.passphrase === 'string' ? options.passphrase : undefined,
            });
        });
    }
    catch (_a) { }
    return found;
}
/** Removes passwords / passphrases from saved tab recovery data and from open plugin tabs */
function scrubSecrets(app) {
    const strip = (profile) => {
        for (const key of SECRET_OPTION_KEYS) {
            delete profile.options[key];
        }
    };
    try {
        const raw = window.localStorage.tabsRecovery;
        if (raw) {
            const tokens = JSON.parse(raw);
            forEachPluginProfile(tokens, strip);
            window.localStorage.tabsRecovery = JSON.stringify(tokens);
        }
    }
    catch (_a) { }
    // tabs already restored from the old data keep the secret in memory, and Tabby would save it again
    const tabs = [];
    const collect = (tab) => {
        tabs.push(tab);
        if (typeof (tab === null || tab === void 0 ? void 0 : tab.getAllTabs) === 'function')
            tab.getAllTabs().forEach(collect);
    };
    app.tabs.forEach(collect);
    for (const tab of tabs) {
        const profile = tab === null || tab === void 0 ? void 0 : tab.profile;
        if (typeof (profile === null || profile === void 0 ? void 0 : profile.id) === 'string' && profile.id.startsWith('connection-manager:') && profile.options) {
            strip(profile);
        }
    }
}
/** @hidden */
let ConnectionManagerModule = class ConnectionManagerModule {
    constructor(app, hotkeys, config, manager) {
        dropEmptyRecoveredTabs();
        const recoveredSecrets = collectSecretsFromRecoveredTabs();
        // Jump host profiles live in memory only: drop the ones older versions saved to config.yaml
        // and register them again for tabs restored from the previous session
        let jumpProfilesInitialized = false;
        config.ready$.subscribe(ready => {
            if (!ready || jumpProfilesInitialized)
                return;
            jumpProfilesInitialized = true;
            manager.initJumpProfiles().catch(e => console.error('[ConnectionManager] Jump profile cleanup failed', e));
            if (recoveredSecrets.length) {
                (() => __awaiter(this, void 0, void 0, function* () {
                    for (const secret of recoveredSecrets) {
                        yield manager.storeSshSecrets(secret.options, secret).catch(() => null);
                    }
                    scrubSecrets(app);
                }))();
            }
        });
        app.ready$.subscribe(() => {
            if (!app.tabs.some(t => t instanceof ConnectionPanelComponent)) {
                app.openNewTabRaw({ type: ConnectionPanelComponent, inputs: {} });
            }
        });
        hotkeys.hotkey$.subscribe(hotkey => {
            if (hotkey === 'connection-manager-open') {
                const existing = app.tabs.find(t => t instanceof ConnectionPanelComponent);
                if (existing) {
                    app.selectTab(existing);
                }
                else {
                    app.openNewTabRaw({ type: ConnectionPanelComponent, inputs: {} });
                }
            }
        });
    }
};
ConnectionManagerModule.ctorParameters = () => [
    { type: external_tabby_core_.AppService },
    { type: external_tabby_core_.HotkeysService },
    { type: external_tabby_core_.ConfigService },
    { type: ConnectionManagerService }
];
ConnectionManagerModule = __decorate([
    (0,core_.NgModule)({
        imports: [
            ng_bootstrap_.NgbModule,
            common_.CommonModule,
            forms_.FormsModule,
            (external_tabby_core_default()),
        ],
        providers: [
            { provide: external_tabby_core_.ConfigProvider, useClass: ConnectionManagerConfigProvider, multi: true },
            { provide: external_tabby_core_.ToolbarButtonProvider, useClass: ConnectionManagerToolbarButtonProvider, multi: true },
            { provide: external_tabby_core_.HotkeyProvider, useClass: ConnectionManagerHotkeyProvider, multi: true },
        ],
        declarations: [
            ConnectionPanelComponent,
            HostEditorComponent,
            GroupEditorComponent,
            MultiExecTabComponent,
        ],
        entryComponents: [
            ConnectionPanelComponent,
            HostEditorComponent,
            GroupEditorComponent,
            MultiExecTabComponent,
        ],
    }),
    __metadata("design:paramtypes", [external_tabby_core_.AppService, external_tabby_core_.HotkeysService, external_tabby_core_.ConfigService, ConnectionManagerService])
], ConnectionManagerModule);
/* harmony default export */ const src = (ConnectionManagerModule);



/******/ 	return __webpack_exports__;
/******/ })()
;
});
//# sourceMappingURL=index.js.map