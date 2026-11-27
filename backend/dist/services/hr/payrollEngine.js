"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PayrollEngine {
    calculateNetSalary(basicSalary, allowances, deductions) {
        return (basicSalary +
            allowances -
            deductions);
    }
}
exports.default = new PayrollEngine();
