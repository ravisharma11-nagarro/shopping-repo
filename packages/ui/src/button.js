"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Button = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const Button = ({ children, ...rest }) => {
    return (0, jsx_runtime_1.jsx)("button", { ...rest, children: children });
};
exports.Button = Button;
