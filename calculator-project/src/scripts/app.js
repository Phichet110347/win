const resultInput = document.getElementById('result');

function appendValue(value) {
    resultInput.value += value;
}

function clearDisplay() {
    resultInput.value = '';
}

function deleteLast() {
    resultInput.value = resultInput.value.slice(0, -1);
}

function calculateResult() {
    try {
        // Use Function constructor for safer evaluation than eval()
        const calculate = new Function('return ' + resultInput.value);
        resultInput.value = calculate();
    } catch (error) {
        resultInput.value = 'Error';
    }
}
