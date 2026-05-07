class CuentaBancaria {
    constructor(saldo) {
        this.saldo = saldo;
    }

    depositar(monto) {
        this.saldo += monto;
        return "Depósito realizado";
    }

    retirar(monto) {
        if (monto > this.saldo) {
            return "Fondos insuficientes";
        }

        this.saldo -= monto;
        return "Retiro realizado";
    }

    verSaldo() {
        return "Saldo actual: $" + this.saldo;
    }
}

const cuenta = new CuentaBancaria(1000);

console.log(cuenta.verSaldo());

console.log(cuenta.depositar(500));
console.log(cuenta.verSaldo());

console.log(cuenta.retirar(300));
console.log(cuenta.verSaldo());