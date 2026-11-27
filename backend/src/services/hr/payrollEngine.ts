class PayrollEngine {
  calculateNetSalary(
    basicSalary: number,
    allowances: number,
    deductions: number
  ) {
    return (
      basicSalary +
      allowances -
      deductions
    );
  }
}

export default new PayrollEngine();