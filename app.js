
const celsiusInput = document.getElementById('celsiusInput')
const convertButton = document.getElementById('convertButton')
const resultFa = document.getElementById('resultFa').querySelector('span')
const resultKel = document.getElementById('resultKel').querySelector('span')


function convertirFahrenheit(celsiusValue){
    const resultado = celsiusValue * (9/5) + 32
    return resultado
}


function convertirKelvin(celsiusValue){
    const resultado = celsiusValue + 273.15
    return resultado
}


convertButton.addEventListener('click', () => {
    const celsiusValue = parseFloat(celsiusInput.value)
    if (isNaN(celsiusValue)) {
        alert('Ingrese un valor numérico valido para Celsius.')
        return
    }
    const fahrenheitValue = convertirFahrenheit(celsiusValue)
    const kelvinValue = convertirKelvin(celsiusValue)
    resultFa.textContent = fahrenheitValue.toFixed(2)
    resultKel.textContent = kelvinValue.toFixed(2)
    celsiusInput.value = ''
})