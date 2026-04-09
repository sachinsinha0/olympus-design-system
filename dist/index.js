"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = exports.darkTheme = exports.lightTheme = void 0;
/**
 * Olympus MUI Design System
 *
 * Usage:
 *   import { lightTheme, darkTheme } from '@sachinsinha0/olympus-theme';
 *   <ThemeProvider theme={lightTheme}> ... </ThemeProvider>
 */
var olympusTheme_1 = require("./olympusTheme");
Object.defineProperty(exports, "lightTheme", { enumerable: true, get: function () { return olympusTheme_1.lightTheme; } });
Object.defineProperty(exports, "darkTheme", { enumerable: true, get: function () { return olympusTheme_1.darkTheme; } });
Object.defineProperty(exports, "default", { enumerable: true, get: function () { return __importDefault(olympusTheme_1).default; } });
//# sourceMappingURL=index.js.map