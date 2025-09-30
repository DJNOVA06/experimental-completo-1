/*
GUIA PRACTICA EXPERIMENTAL Nro 1
Objetivo general
  • Aplicar estructuras de programación para manipular cadenas de 
    texto y arreglos numéricos.
  • Desarrollar la capacidad de almacenar, recorrer y transformar 
    colecciones de datos.
  • Diferenciar entre resolver problemas con un solo dato (secuencial) 
    y con múltiples datos (arreglos).

1. Bloque 1 – Cadenas (1 dato) → Se procesan textos y palabras 
individualmente.
2. Bloque 2 – Cadenas con Arreglos (varios datos) → Se procesan 
varios textos/palabras almacenados en un arreglo.
*/

//EJERCICIO 1                     
/*                                                             
entrada: cadenas(leer)=lista[cadena]; palabra(leer)=""; i = 0
proseso 1: Contar caracteres de una palabra                                                           
    leer palabra                                                     
    ESCRIBIR "palabra ingresada = (palabra)"                         
    ESCRIBIR "la palabra tiene (longitud(letra)) letras" 
proceso 2: contar caracteres de varias palabras
    cadenas = ["manzana","pera","sandia"]
        PARA i HASTA longitud(cadena) HACER
           ESCRIBIR "palabra ingresada = (palabra)"                         
           ESCRIBIR "la palabra tiene (longitud(letra)) letras" 
        FIN PARA
salida:                                                               
    presenta pantalla la palabra ingresada y su longitud                                                                    
*/
function contarcaracteres(palabra){
    console.log("palabra ingresada = "+palabra)
    console.log("la palabra tiene "+ palabra.length+" letras")
}

function cadena11(palabra){
    console.log("verificando cuantas letras tiene cada palabra:")
    contarcaracteres(palabra)
}
function cadena21(palabras){
    console.log("verificando cuantas letras tiene cada palabra:")
    for(i=0; i < palabras.length; i++){
        console.log("------------------------------------------")
        contarcaracteres(palabras[i])
    }
}

// cadena11("manzana")
// cadena21(["Manzana", "Pera","Sandia"])


//EJERCICIO 2
/*
entrada: oraciones(leer)=lista[caracter]; oracion(leer)=""; i=0; c=0; suma(calcular)=0; letra(leer)=""
=proseso 1: Contar apariciones de una letra específica
    Escribir "Ingrese la oracion:"
    Leer oracion
    Escribir "Ingrese la letra a contar:"
    Leer letra
    contador <- 0
    Para i <- 1 Hasta Longitud(texto) Con Paso 1 Hacer
        Si Minusculas(Subcadena(texto, i, i)) = Minusculas(letraBusqueda) Entonces
            contador <- contador + 1
        FinSi
    FinPara  
=proceso 2: contar apariciones de una letra en varias fraces
    texto=["me encanta el cafe","estudio programacion"]
        oracion1 = texto[i]
    oracion2 = oracion1 [separado por ("")]
    PARA i HASTA longitud(oracion1) HACER
        suma = 0
        PARA c HASTA longitud(oracion2) HACER
            SI (oracion2[c] = letra ) ENTONCES
                suma = suma + 1
            FIN SI
        FIN PARA
        SI (suma = 1) ENTONCES
            ESCRIBIR "en la frase (i+1) , la "(letra)" aparece (suma) ves"
        SINO SI (suma > 1)
            ESCRIBIR "en la frase (i+1) , la "(letra)" aparece (suma) veces"
        SINO
            ESCRIBIR "en la frase (i+1) , la "(letra)" no aparece "
        FIN SI
    FIN PARA
salida:                                                               
    presenta pantalla la palabra ingresada y su longitud                                                                    
*/
function textoletra(oracion, letra){
    suma = 0 
    for(c=0; c < oracion.length; c++){
        verificar=oracion[c]
        if(verificar.toLowerCase() === letra){
            suma = suma + 1
        }
    }
    console.log("frase = "+oracion)
    if (suma === 1){
        console.log (" --En la frase, la "+letra+" aparece "+suma+" ves")
    }else if (suma > 1){
        console.log (" --En la frase, la "+letra+" aparece "+suma+" veces")
    }else{
        console.log (" --En la frase, la "+letra+" no aparece")
    }
}
function cadena12(oracion, letra){
    console.log("verificando cuantas veses se repite la letra "+letra+" en cada texto")
    textoletra(oracion,letra)
}
function cadena22(oraciones, letra){
    console.log("verificando cuantas veses se repite la letra "+letra+" en cada texto")
    for(i=0; i < oraciones.length; i++){
        textoletra(oraciones[i], letra)
    }
}
// cadena12( "Me encanta el café", "e")
// cadena22(["Me encanta el café", "Estudio programación"], "e")


//EJERCICIO 3
/*
entrada: texto(leer)=lista[cadena]; letras1(leer)="";letras2(leer)=""; i=0; c= longitud(letras2)-1 ; suma = ""
=proseso 1: Invertir un texto
    Escribir "Escriba un texto"
    Leer letra2
    textoInvertido <- ""
    Para c Hasta 0 Con Paso -1 Hacer
        suma <- suma + letra2[c]
    FinPara
    ESCRIBIR "(letra1) --> (suma)"
=proceso 2: Invertir varios textos
    texto = ["quito","lima"]
    letras1 = texto [i]
    letras2 = letras1 [separado por ("")]
    suma = ""
    PARA i HASTA longitud(texto) HACER
        PARA c HASTA 0 HACER
            suma = suma + letras2[i]
        FIN PARA
        ESCRIBIR "(letra1) --> (suma)"
    FIN PARA
salida:                                                               
    presentara cada palabra con su inversa                                                                  
*/
function invertirletras(texto){
    letras1 = texto
    letras2 = letras1.split("")
    suma = ""
    for (c=letras2.length-1; c >= 0; c--){
        suma = suma + letras2[c]
    }
    console.log(letras1+" --> "+suma)
}
function cadena13(texto){
    console.log("Invertir la palabra:")
    invertirletras(texto)
}
function cadena23(textos){
    console.log("Invertir cada palabra del arreglo:")
    for(i=0; i < textos.length; i++){
        invertirletras(textos[i])
    }
}
// cadena13("quito")
// cadena23(["Quito", "Lima"])


//EJERCICIO 4
/*
entrada: palabras(leer)=lista[cadena]; ele(leer)=""; conjunto1(leer)="";conjunto2(leer)=""; i =0; c=0
=proseso 1: Comparar longitudes de cadenas
    Escribir "Escriba un texto"
    Leer conjunto1
    Escribir "Escriba otro texto"
    Leer conjunto2
    Si longitud(conjunto1) > longitud(conjunto2) Entonces
        Escribir "El primer texto '", texto1, "' tiene mas letras."
    SiNo
        Si longitud(conjunto2) > longitud(conjunto1) Entonces
            Escribir "El segundo texto '", texto2, "' tiene mas letras."
        SiNo
            Escribir "Ambos tienen la misma cantidad de letras."
        FinSi
    FinSi
=proceso 2: comparar longitudes de pares de palabras en arreglo
    PARA i HASTA longitud(palabra) HACER
        ele = palabras[i]
        conjunto1 = ele[0]
        conjunto2 = ele[1]
        SI (longitud(conjunto1) > longitud(conjunto2)) ENTONCES
            ESCRIBIR "(conjunto1) tiene mas letras que (conjunto2)"
        SINO SI (longitud(conjunto2) > longitud(conjunto1)) ENTONCES
            ESCRIBIR "(conjunto2) tiene mas letras que (conjunto1)"
        SINO 
            Escribir "Ambos tienen la misma cantidad de letras."
        FIN SI
    FIN PARA
salida:                                                               
    presentar pantalla la comparacion entre palabras                                                       
*/
function comprobarlongitudes(palabras){
    ele = palabras
    conjunto1 = ele[0]
    conjunto2 = ele[1]

    console.log(conjunto1+" = "+conjunto1.length+" letras")
    console.log(conjunto2+" = "+conjunto2.length+" letras")

    if (conjunto1.length > conjunto2.length){
        console.log(conjunto1+" tiene mas letras que "+ conjunto2)
    }else if (conjunto2.length > conjunto1.length){
        console.log(conjunto2+" tiene mas letras que "+ conjunto1)
    }else{
        console.log("Ambos tienen la misma cantidad de letras.")
    }
}
function cadena14(palabras){
    console.log("Comparando el conjunto de palabras sus longitudes y verificando cual tiene mas letras:")
    comprobarlongitudes(palabras)
}
function cadena24(palabras){
    console.log("Comparando los conjunto de palabras sus longitudes y verificando cual tiene mas letras:")
    for (i=0; i < palabras.length; i++){
        comprobarlongitudes(palabras[i])
        console.log("------------------------------------------------------------")
    }
}
// cadena14([ "García", "Pérez"])
// cadena24([["García","Pérez"], ["Lopez","Ramirez"]])

//EJERCICIO 5
/*
entrada: nombres(leer)= lista[cadena]; letras(leer)="";letras2(leer)=""; i=0; suma(calcular)=""; c=0; n=0
=proseso 1: Iniciales de un nombre completo
    Escribir "Escriba un nombre Completo"
    Leer letras
    letras2 <- letras[separado por (" ")]
    suma <- ""
    PARA c HASTA longitud(letra2) HACER
        n = letras2 [c]
        PARA d HASTA longitud(n) HACER
            SI (d = 0) ENTONCES
                suma = suma + n[d] + "."
            FIN SI
        FIN PARA
    FinPara
=proceso 2: iniciales de varios nombres completos
    PARA i HASTA longitud(nombres) HACER
        letras = nombres[i]
        letras2 = letras [separado por (" ")]
        PARA c HASTA longitud(letra2) HACER
            N = letras2 [c]
            PARA d HASTA longitud(n) HACER
                SI (d = 0) ENTONCES
                    suma = suma + n[d] + "."
                FIN SI
            FIN PARA
        FIN PARA
        ESCRIBIR "(nombres) --> (suma)"
    FIN PARA
salida:                                                               
    presentar pantalla la comparacion entre palabras                                                       
*/
function iniciales(nombres){
    letras = nombres
    letras2 = letras.split(" ")
    suma = ""
    for(c=0; c < letras2.length; c++){
        n = letras2[c]
        for(d=0; d < n.length; d++){
            if(d === 0){
                suma = suma + n[d].toUpperCase() + "."
            }
        }
    }
    console.log(nombres+" --> "+suma)
}
function cadena15(nombres){
    console.log("verificando las iniciales de los nombres y apellidos:")
    iniciales(nombres)
}
function cadena25(nombres){
    console.log("verificando las iniciales de los nombres y apellidos del arreglo:")
    for(i=0; i < nombres.length; i++){
        iniciales(nombres[i])
        console.log("------------------------------------------------------------")
    }
}
// cadena15("Ana María Torres")
// cadena25(["Ana María Torres", "Juan Carlos Pérez"])

//EJERCICIO 6
/*Reemplazo de caracteres
 Definir texto, letra, caracter, textoReemplazo Como Caracter
    Definir i Como Entero
    Escribir "Escriba una Palabra"
    Leer texto
    Escribir "Escriba la letra a cambiar"
    Leer letra
    Escribir "Diga el caracter por la que quiere cambiar"
    Leer caracter
    textoReemplazo <- ""
    Para i <- 1 Hasta Longitud(texto) Con Paso 1 Hacer
        Si Subcadena(texto, i, i) = letra Entonces
            textoReemplazo <- textoReemplazo + caracter
        SiNo
            textoReemplazo <- textoReemplazo + Subcadena(texto, i, i)
        FinSi
    FinPara
    Escribir textoRee
*/
function llamarejercicio6 (texto,letra,caracter){
  let textoReemplazo = texto.replaceAll(letra,caracter)
    console.log(texto+" --> "+textoReemplazo)
}

function ejercicio6_1(texto,letra,caracter){
    llamarejercicio6(texto,letra,caracter)
}

function ejercicio6_2 (arreglo,letra,caracter){
  i=0 
  while (i<arreglo.lenght){
    llamarejercicio6(arreglo[i],letra,caracter)
    i++ 
  }
}
// ejercicio6_1("martita lara","a","#")
// ejercicio6_2(["me duele el pie mama"],"e","=")

//EJERCICIO 7
/*Palabra palíndroma
  Definir texto, textoInvertido Como Caracter
    Definir i Como Entero
    Escribir "Escriba una palabra"
    Leer texto
    textoInvertido <- ""
    Para i <- Longitud(texto) Hasta 1 Con Paso -1 Hacer
        textoInvertido <- textoInvertido + Subcadena(texto, i, i)
    FinPara
    Si texto = textoInvertido Entonces
        Escribir "Su palabra es un palindromo"
    SiNo
        Escribir "Su palabra no es un palindromo"
    FinSi
*/
function llamarejercicio7(texto) {
 let textoInvertido = texto.split("").reverse().join("")
    if (texto === textoInvertido) {
        console.log(texto+" es un palíndromo")
    } else {
        console.log(texto+" no es un palíndromo")
    }
}

function ejercicio7_1(texto){
  llamarejercicio7(texto)

} 

function ejercicio7_2(arreglo) {
  i=0
 while (i < arreglo.length ){
  llamarejercicio7(arreglo[i])
  i++
 }
}
//ejercicio7_1 ("reconocer")
// ejercicio7_2 (["reconocer","sol"])

//EJERCICIO 8
/*Frase con mayor cantidad de caracteres
Definir frase1, frase2 Como Caracter
    Definir longitud1, longitud2 Como Entero
    Escribir "Escriba una frase"
    Leer frase1
    Escribir "Escriba otra frase"
    Leer frase2
    longitud1 <- Longitud(frase1)
    longitud2 <- Longitud(frase2)
    Si longitud1 > longitud2 Entonces
        Escribir "La frase '", frase1, "' es mas larga."
    SiNo
        Si longitud2 > longitud1 Entonces
            Escribir "La frase '", frase2, "' es mas larga."
        SiNo
            Escribir "Las frases son igual de largas."
        FinSi
    FinSi
*/
function llamarejercicio8 (frase1,frase2){
    let longitud1 = frase1.length
    let longitud2 = frase2.length
    console.log(frase1 +" --> "+frase1.length+" letras")
    console.log(frase2 +" --> "+frase2.length+" letras")
    if (longitud1 > longitud2) {
        console.log("La frase '" + frase1 + "' es más larga")
    } else if (longitud2 > longitud1) {
        console.log("La frase '" + frase2 + "' es más larga")
    } else {
        console.log("Las frases son igual de largas")
}
}
function ejercicio8_1 (frase1,frase2){
 llamarejercicio8(frase1,frase2)
 
}
function ejercicio8_2 (arreglo){
  i=0
  while (i < arreglo.length){
    ele = arreglo[i]
    frase1 = ele[0]
    frase2 = ele[1]
    llamarejercicio8(frase1,frase2)
    i++
  }
}
// ejercicio8_1 ("la vida es dura pero"," mas dura es la carrera jaja")
// ejercicio8_2 ([["la vida es dura","la tumba de las luciernagas"],["que viva","la grasa"]])

//EJERCICIO 9
/*Contar apariciones de un carácter elegido
bosquejo
entrada:
    oracion(leer)=""; caracter(leer)=""; i=0; letra=0; suma(calcular)=0
proceso:
    LEER letra = oracion [separado por ("")]
    LEER caracter
    suma = 0
    PARA i HASTA longitud(letra) HACER
        SI (letra[i] === caracter) ENTONCES
            suma = suma + 1
        FIN SI
        i = i + 1
    FIN PARA
salida:
    si se encuentra un caracter:
        ESCRIBIR "la letra (caracter) aparece (suma) vez"
    si se encuentra mas de un caracter:
        ESCRIBIR "la letra (caracter) aparece (suma) veces"
    si es 0:
        ESCRIBIR "la letra (caracter) no aparece en el texto"
*/
function llamarejercicio9 (oracion,caracter){
     letra = oracion.split("")
    suma=0
    for (c=0; c < letra.length; c++){
        if (letra[c] === caracter){
            suma=suma+1
        }
    }
    if (suma === 1){
        console.log("  la letra "+caracter+" aparece "+suma+" vez")
    }else if (suma > 1){
        console.log("  la letra "+caracter+" aparece "+suma+" veces")
    }else{
        console.log("  la letra "+caracter+" no aparece en el texto")
    }
}
function ejercicio9_1 (oracion,caracter){
    llamarejercicio9 (oracion,caracter)
}
function ejercicio9_2 (arreglo){
  i=0
  while (i < arreglo.length){
      ele = arreglo[i]
      oracion = ele [0]
      caracter = ele [1]
      llamarejercicio9(oracion,caracter)
      i++
  }
}
// ejercicio9_1 ("el ecuador es un pais amazonico","i")
// ejercicio9_2 ([["prefiero morir de pie","e"],["dios es amor","o"]])

//EJERCICIO 10
/*dividir oraciones en palabras
bosquejo
entrada:
    oracion(leer)=""; i=0; palabras=0
proceso:
    LEER palabras = oracion [separado por (" ")]
    
    PARA i HASTA longitud(palabras) HACER
        ESCRIBIR "(palabra[i])"
    FIN PARA
salida:
    presentara palabra por palabra que se encuentra en el texto
*/
function llamarejercicio10 (oracion){
  console.log("Dividiendo el texto por palabras:")
    console.log("  oracion ingresada:  "+ oracion)
    console.log("  dividido por palabras:")
    palabra = oracion.split(" ")
    for (c=0; c < palabra.length; c++){
        console.log("   -"+palabra)
    }
}
function ejercicio10_1 (oracion){
  llamarejercicio10 (oracion)
}
function ejercicio10_2 (arreglo){
  i=0
  while (i < arreglo.length){
    llamarejercicio10(arreglo[i])
    console.log("----------------------------------------------------------------------")
    i++
  }
    
}
// ejercicio10_1 ("no hay finales felices en nigth city")
ejercicio10_2 (["tal vez","mañana sea solo un recuerdo"])

//=================================================================================================================================================
/*
Bloque 3 – Problemas Secuenciales numéricos (1 dato o pocos 
datos) → Cálculos directos sin usar arreglos.
Bloque 4 – Problemas Numéricos con Arreglos (varios datos) → Se 
resuelven los mismos problemas del bloque 3 pero ahora con 
arreglos.
*/
//EJERCICIO 1
//Promedio de un arreglo 
//Entrada: [5, 7, 9, 3, 6] 
//Salida: "El promedio es 6" 
//--- Bosquejo ---
//1. Leer un arreglo de números
//2. Inicializar suma en 0
//3. Recorrer el arreglo y sumar cada número
//4. Dividir la suma entre la cantidad de elementos
//5. Mostrar el promedio

function ejercicio11 (num1,num2,num3,num4,num5){
    suma = num1+num2+num3+num4+num5
    
    let promedio
    promedio = suma / 5

    console.log("numeros ingresados: "+num1+","+num2+","+num3+","+num4+","+num5)
    console.log("para sacar promedio: "+suma+"/5")
    console.log("El promedio es "  + promedio)
}

ejercicio21 = function (numeros) {
    let suma = 0
    for (let i = 0; i < numeros.length; i ++ ) {
        suma = suma + numeros[i] 
    }
    let promedio
    promedio = suma / numeros.length

    console.log("numeros ingresados: "+numeros)
    console.log("para sacar promedio: "+suma+"/"+numeros.length)
    console.log("El promedio es "  + promedio)
}

function numerico21(numeros){
    ejercicio21(numeros)
}
// ejercicio11(5, 7, 9, 3, 6)
// numerico21([5,7,9,3,6])

//EJERCICIO 2
// Contar impares en un arreglo 
// Entrada: [2, 5, 7, 8, 10] 
// Salida: "Cantidad de impares: 2" 
//--- Bosquejo ---
//1. Leer un arreglo de números
//2. Inicializar contador en 0
//3. Recorrer el arreglo
//4. Si el número es impar, aumentar contador
//5. Mostrar la cantidad de impares
function ejercicio22(num1,num2,num3,num4,num5){
    c=0
    if (num1 %2!==0) {
        console.log(num1)
        c = c+1
    }
    if (num2 %2!==0) {
        console.log(num2)
        c = c+1
    }
    if (num3 %2!==0) {
        console.log(num3)
        c = c+1
    }
    if (num4 %2!==0) {
        console.log(num4)
        c = c+1
    }
    if (num5 %2!==0) {
        console.log(num5)
        c = c+1
    } 
    console.log("Numero de impares: "+c)
}

ejercicio12 = function (numeros) {
    let c = 0
    for (let i = 0;  i < numeros.length ; i ++) {
        if (numeros[i] %2!==0) {
        console.log(numeros[i])
        c = c+1
        } 
    }
    console.log("Cantidad de inpares "+ c)
}
function numerico12(numeros){
    impares=ejercicio12(numeros)
}
// ejercicio22(2,5,7,8,10)
// numerico12([3,5,3,2,7])

//EJERCICIO 3
/*Leer 5 edades y contar cuántos son mayores de edad.
Entrada: 15, 22, 18, 30, 12
Salida: "Mayores de edad: 3"
//--- Bosquejo ---
//1. Leer 5 números
//2. Inicializar contador en 0
//3. Recorrer el arreglo
//4. Si un número es mayor que los demas, aumentar contador
//5. Mostrar la cantidad de edades mayores
*/
function ejercicio31(edad1, edad2, edad3, edad4, edad5){
    c = 0
    if(edad1 >= 18){
        console.log(edad1)
        c++
    }
    if(edad2 >= 18){
        console.log(edad2)
        c++
    }
    if(edad3 >= 18){
        console.log(edad3)
        c++
    }
    if(edad4 >= 18){
        console.log(edad4)
        c++
    }
    if(edad5 >= 18){
        console.log(edad5)
        c++
    }
    console.log("cantidad de edades mayores = "+c)
}
function ejercicio32(edades){
    if(edades >= 18){
        console.log(edades)
        c++
    }
    return c
}
function numerico32(edades){
    c=0
    for(i=0; i<edades.length; i++){
        cantidad = ejercicio32(edades[i])
    }
    console.log("cantidad de edades mayores = "+cantidad)
}
// ejercicio31( 15, 22, 18, 30, 12)
// numerico32([15, 22, 18, 30, 12])

//EJERCICIO 4
/*Buscar un valor en 4 números
Entrada: (4, 8, 15, 23), valor=15
Salida: "El valor 15 existe."
//--- Bosquejo ---
//1. Leer 4 números
//2. Recorrer el arreglo con ciclo
//3. Si un número es igual al valor buscado, si existe el valor; sino, no existe el valor
//4. Mostrar valor como existente o no existente
*/
function ejercicio41(num1,num2,num3,num4,valor){
    if(num1 === valor){
        console.log("el numero "+valor+" si existe")
    } else if(num2 === valor){
        console.log("el numero "+valor+" si existe")
    } else if(num3 === valor){
        console.log("el numero "+valor+" si existe")
    } else if(num4 === valor){
        console.log("el numero "+valor+" si existe")
    } else {
        console.log("el numero "+valor+" no existe")
    }   
}
function ejercicio42(numeros,valor){
    if(numeros === valor){
        console.log("el numero "+valor+" si existe")
    }
}
function numerico41(num1,num2,num3,num4,valor){
    ejercicio41(num1,num2,num3,num4,valor)
}
function numerico42(numeros,valor){
    for(i=0; i<numeros.length; i++){
        ejercicio42(numeros[i],valor)
    }
}
// numerico41(4, 8, 15, 23,15)
// numerico42([4, 8, 15, 23],15)

//EJERCICIO 5
/*Concatenar 3 palabras
Entrada: "Me", "gusta", "programar"
Salida: "Me gusta programar"
//--- Bosquejo ---
//1. Leer 3 palabras
//2. Inicializar contador en 0
//3. Recorrer el arreglo con ciclo
//4. aumenta contador con cada palabra
//4. Mostrar las 3 palabras ya concatenadas
*/
function ejercicio51(pal1,pal2,pal3){
    suma = ""
    suma = pal1 +" "+ pal2 +" "+ pal3
    return suma
}
function ejercicio52(palabras){
    suma = suma + palabras + " "
}

function cadena51(pal1,pal2,pal3){
    contado = ejercicio51(pal1,pal2,pal3)
    console.log("resultado = "+contado)
}
function cadena52(palabras){
    suma = ""
    for(i=0; i<palabras.length; i++){
        ejercicio52(palabras[i])
    }
    console.log("resultado = "+suma)
}
// cadena51("Me", "gusta", "programar")
// cadena52(["Me", "gusta", "programar"])

//EJERCICIO 6
//Calcular el cubo de 3 números. 
//Entrada: 2, 3, 4 
//Salida: 8, 27, 64
//--- Bosquejo ---
//1. Leer 3 números
//2. Calcular el cubo de cada uno (n*n*n)
//3. Mostrar los resultados 
calcularCubo1 = function (n1,n2,n3) {
    let cubo1 =0,cubo2 = 0,cubo3 = 0
    cubo1 = n1 **3
    cubo2 = n2 **3
    cubo3 = n3 **3
    console.log("el resultado es: "+cubo1 +","+ cubo2 +"," +cubo3) 
}

calcularCubo2 = function (numeros) {
cubo = numeros**3
return cubo
}

calcularCuboArreglo = function (num) {
    cuboarreglo = []
for (let i  = 0;  i< num.length; i++) {
    cuboarreglo[i] = calcularCubo2(num[i])
}
    console.log("El resultado es: ["+cuboarreglo+"]")
}
// calcularCubo1(2,3,4)
// calcularCuboArreglo([7,8,9])


//EJERCICIO 7
// Mostrar tabla de multiplicar de un número. 
// Entrada: 5 
// Salida: 5, 10, 15, …, 50
//--- Bosquejo ---
//1. Leer un número
//2. Repetir desde 1 hasta 10
//3. Multiplicar el número por el contador
//4. Mostrar cada resultado
tablaMultiplicar = function (numero) {
    for (let c = 1; c <= 10  ;c++) {
       console.log(numero*c)  
    }
}
numerica12 = function (numero){
    console.log("Tabla de "+numero+" del 1 al 10")
    tablaMultiplicar(numero)
}

numerica22 = function (arreglo) {
    for (let i = 0; i  < arreglo.length; i++) {
        console.log("Tabla de "+arreglo[i]+" del 1 al 10")
        tablaMultiplicar(arreglo[i])
    }
}
// numerica1(2)
// numerica2([3,7])


//EJERCICIO 8
//Calcular factorial de un número. 
//Entrada: 4 
//Salida: 24
//--- Bosquejo ---
//1. Leer un número
//2. Inicializar resultado en 1
//3. Multiplicar resultado por cada número de 1 a N
//4. Mostrar el resultado
calcularFactorial= function (numero) {
let resultado = 1  
for (let c = 1; c <= numero ; c++) {
resultado = resultado*c 
}
return resultado
}

numerica1 = function (numeros) {
    factorial = calcularFactorial(numeros)
    console.log("Factorial de "+ numeros +" es "+ factorial)  
}

numerica2 = function (numeros) {
    for (let i = 0;  i < numeros.length; i++) {
      factorial=calcularFactorial(numeros[i])
      console.log("Factorial de "+ numeros[i] +" es "+ factorial)  
    }   
}
// numerica1(4)
// numerica2([4,7,4])


// EJERCICIO 9
// Leer 4 números y mostrar los que sean pares. 
// Entrada: 3, 8, 11, 14 
// Salida: 8, 14 
//--- Bosquejo ---
//1. Leer 4 números
//2. Revisar cada uno → si es par mostrarlo
mostrarPares1 = function (n1,n2,n3,n4) {
    console.log("numeros pares:")
    if (n1%2==0) {
        console.log(n1) 
    }
    if (n2%2==0) {
        console.log(n2)    
    }
    if (n3%2==0) {
        console.log(n3) 
    }
    if (n4%2==0) {
        console.log(n4) 
    }
}

mostrarPares = function (numeros) {
  let nuevoArreglo=[]
  console.log("numeros pares:")
   for (let i = 0; i < numeros.length; i++) {
      if (numeros[i]%2==0) {
        console.log(numeros[i]) 
        nuevoArreglo[nuevoArreglo.length] = numeros[i]
      }
   }
   return nuevoArreglo
}

mostrarPar2 = function(nu) {
    let impares = mostrarPares(nu) // reutilizamos la función
    console.log("Arreglo de pares:", impares)
}
// mostrarPares1(10,9,8,6)
// mostrarPar2([2,7,9,8])

//EJERCICIO 10
//Sumar 2 grupos de 3 números. 
//Entrada: A=(2,4,6), B=(1,3,5) 
//Salida: C=(3,7,11)
//--- Bosquejo ---
//1. Leer 2 grupos de 3 números
//2. Sumar cada posición A[i] + B[i]
//3. Mostrar el nuevo grupo C

sumarGrupos1 = function (a1,a2,a3,b1,b2,b3) {
    let c1 = a1 + b1
    let c2 = a2 + b2
    let c3 = a3 + b3
    console.log("C = (" + c1 +"  " + c2 + "  " + c3 + ")" )
}
sumarGrupos = function (grupoA, grupoB) {
    let grupoC = []
    for (let i = 0; i < grupoA.length; i++) {
        let suma = grupoA[i] + grupoB[i]
        grupoC.push(suma)   // 
    }
    return grupoC 
}
sumarArreglos = function (arreglo1, arreglo2) {
    resultado = sumarGrupos(arreglo1, arreglo2)
    console.log("La suma de los arreglos es:", resultado)
}
// sumarGrupos1(2,3,4,4,4,4)
// sumarArreglos([3,3,3],[4,10,3])
