class Conversion {
    constructor(p, d, e, l, y) {
        this.peso = p;
        this.dolares = d;
        this.euros = e;
        this.libras = l;
        this.yenes = y;
    }
    //metodo convertir a dolares
    calcularDolares() {
        const dolares = this.peso * 18.34;
        return dolares.toFixed(2);
    }
    //metodo convertir a euros
    calcularEuros() {
        const euros = this.peso * 19.74;
        return euros.toFixed(2);
    }
    //metodo convertir a libras
    calcularLibras() {
        const libras = this.peso * 22.08;
        return libras.toFixed(2);
    }
    //metodo convertir a yenes
    calcularYenes() {
        const yenes = this.peso * 0.13;
        return yenes.toFixed(2);
    }
    generarResumen() {
        const dolares = this.calcularDolares();
        const euros = this.calcularEuros();
        const libras = this.calcularLibras();
        const yenes = this.calcularYenes();
        return `Cantidad en Pesos: ${this.peso} <br>
                Equivalente en Dolares: <strong> $ ${dolares} </strong> <br>
                Equivalente en Euros: <strong> € ${euros} </strong> <br>
                Equivalente en Libras: <strong> £ ${libras} </strong> <br>
                Equivalente en Yenes: <strong> 	¥ ${yenes} </strong> <br>`;
    }
}

//escuchador
document.getElementById('formulario').addEventListener("submit", function (e) {
    //e
    e.preventDefault();
    const monto = parseFloat(document.getElementById('monto').value);
    const peso = monto;
    const dolares = 0;
    const euros = 0;
    const libras = 0;
    const yenes = 0;


    //crear objeto-instancio la clase
    const objConversion = new Conversion(peso, dolares, euros, libras, yenes);

    //invocar metodos
    document.getElementById('resumen').innerHTML = objConversion.generarResumen();
});