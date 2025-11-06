export const smallCalculate = (emp:any,attendance:any[])=>{
    const gross = emp.basicSalary +emp.hra +emp.allowances;
    const pf = emp.basicSalary * 0.12;
    const daily = gross/emp.workingDaysPerMonth;

    let full = 0, half = 0;
    attendance.forEach(a=>{
        if (a.hourWorked<8)half++;else full++;
    })
    const salary  = full * daily + half * (daily/2);
    const tax = salary * 0.05;
    const net = salary -tax -pf -emp.otherDeductions;
    return {gross,pf,full,half,tax,net}
}
