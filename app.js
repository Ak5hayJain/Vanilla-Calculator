let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        let value = e.target.textContent.trim();  // More reliable than innerHTML

        if (value === '=') {
            try {
                string = eval(string);  // Use cautiously
                input.value = string;
            } catch (error) {
                input.value = "Error";
                string = "";
            }
        }
        else if (value === 'AC') {
            string = "";
            input.value = string;
        }
        else if (value === 'DEL') {
            string = string.slice(0, -1);
            input.value = string;
        }
        else {
            string += value;
            input.value = string;
        }
    });
});
document.addEventListener('keydown', (e) => {
    const key = e.key;

    if (/[\d\+\-\*\/\.\%]/.test(key)) {
        string += key;
        input.value = string;
    } else if (key === 'Enter') {
        try {
            string = eval(string);
            input.value = string;
        } catch {
            input.value = "Error";
            string = "";
        }
    } else if (key === 'Backspace') {
        string = string.slice(0, -1);
        input.value = string;
    } else if (key.toLowerCase() === 'c') {
        string = "";
        input.value = string;
    }
});
